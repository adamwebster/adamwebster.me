'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Button,
  Card,
  ErrorState,
  Field,
  Input,
  Select,
  Textarea,
} from '@/design-system';
import { services, site } from '@/lib/site';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPICS = [
  ...services.map(service => service.title),
  'Something else',
].map(topic => ({ value: topic, label: topic }));

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type Status = 'editing' | 'sending' | 'sent' | 'failed';

function Sent({ onReset }: { onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <Card className="text-center">
      <h3 ref={heading} tabIndex={-1} className="text-2xl font-semibold">
        Thanks, your message is on its way
      </h3>
      <p className="mt-2 text-muted">I’ll reply to the address you gave.</p>
      <Button variant="secondary" className="mt-6" onClick={onReset}>
        Send another
      </Button>
    </Card>
  );
}

/**
 * Sends a message through a form service, so no email address appears on the
 * site. The service's address is `site.contactEndpoint`.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('editing');
  const [errors, setErrors] = useState<Errors>({});
  // Kept here so that nothing typed is lost if sending fails.
  const [values, setValues] = useState({
    name: '',
    email: '',
    topic: TOPICS[0].value,
    message: '',
    // Left empty by people; filled in by simple spam bots.
    _gotcha: '',
  });
  const set = (name: keyof typeof values) => (value: string) =>
    setValues(current => ({ ...current, [name]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = 'Enter your name.';
    if (!EMAIL.test(values.email.trim()))
      next.email = 'Enter an email address, like name@example.com.';
    if (!values.message.trim()) next.message = 'Write a short message.';
    setErrors(next);

    const first = (['name', 'email', 'message'] as const).find(f => next[f]);
    if (first) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }

    setStatus('sending');
    try {
      if (!site.contactEndpoint) throw new Error('No form service is set');
      const response = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams(values),
      });
      if (!response.ok) throw new Error(`Form service: ${response.status}`);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <Sent
        onReset={() => {
          setValues(v => ({ ...v, message: '' }));
          setStatus('editing');
        }}
      />
    );
  }

  if (status === 'failed') {
    return (
      <ErrorState
        title="Your message wasn’t sent"
        action={
          <Button variant="secondary" onClick={() => setStatus('editing')}>
            Back to my message
          </Button>
        }
      >
        {site.contactEndpoint
          ? 'Check your connection and try again.'
          : 'The form isn’t connected to a service yet.'}
      </ErrorState>
    );
  }

  return (
    <Card>
      <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <Input
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={e => set('name')(e.target.value)}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={e => set('email')(e.target.value)}
          />
        </Field>
        <Field label="I’m interested in" className="sm:col-span-2">
          <Select
            name="topic"
            options={TOPICS}
            value={values.topic}
            onChange={set('topic')}
          />
        </Field>
        <Field label="Message" error={errors.message} className="sm:col-span-2">
          <Textarea
            name="message"
            rows={5}
            value={values.message}
            onChange={e => set('message')(e.target.value)}
          />
        </Field>
        {/* The trap for bots: out of sight and out of the tab order. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <input
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={values._gotcha}
            onChange={e => set('_gotcha')(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </Button>
          <p className="text-sm text-muted">
            Your details go to me through a form service.
          </p>
        </div>
      </form>
    </Card>
  );
}
