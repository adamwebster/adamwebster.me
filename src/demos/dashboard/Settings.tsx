'use client';

import {
  Button,
  Card,
  Checkbox,
  Dialog,
  Field,
  Input,
  Select,
} from '@/design-system';
import { FormEvent, useRef, useState } from 'react';
import {
  ACCOUNT_PLANS,
  accountPlan,
  Member,
  Role,
  ROLE_SUMMARY,
  ROLES,
  Settings as Values,
} from './account';
import { Branding } from './Branding';
import { money } from './data';
import { useStore } from './store';
import { Avatar, Badge } from './ui';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const roleOptions = ROLES.map(role => ({ value: role, label: role }));

const NOTIFICATIONS = [
  { name: 'notifyFailed', label: 'A payment fails' },
  { name: 'notifySignups', label: 'Someone signs up' },
  { name: 'notifyWeekly', label: 'A weekly summary' },
] as const;

function WorkspaceForm() {
  const { settings, saveSettings } = useStore();
  const [values, setValues] = useState(settings);
  const [errors, setErrors] = useState<{
    workspace?: string;
    billingEmail?: string;
  }>({});
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof Values>(name: K, value: Values[K]) => {
    setValues(v => ({ ...v, [name]: value }));
    setSaved(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (!values.workspace.trim()) next.workspace = 'Enter a workspace name.';
    if (!EMAIL.test(values.billingEmail.trim())) {
      next.billingEmail = 'Enter an email address, like name@example.com.';
    }
    setErrors(next);
    const first = (['workspace', 'billingEmail'] as const).find(f => next[f]);
    if (first) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }
    saveSettings({
      ...values,
      workspace: values.workspace.trim(),
      billingEmail: values.billingEmail.trim(),
    });
    setSaved(true);
  };

  return (
    <Card as="section" title="Workspace">
      <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Workspace name" error={errors.workspace}>
          <Input
            name="workspace"
            autoComplete="off"
            value={values.workspace}
            onChange={e => set('workspace', e.target.value)}
          />
        </Field>
        <Field label="Send receipts to" error={errors.billingEmail}>
          <Input
            name="billingEmail"
            inputMode="email"
            autoComplete="off"
            value={values.billingEmail}
            onChange={e => set('billingEmail', e.target.value)}
          />
        </Field>
        <fieldset className="space-y-2 sm:col-span-2">
          <legend className="mb-2 text-sm font-medium">Email me when</legend>
          {NOTIFICATIONS.map(n => (
            <Checkbox
              key={n.name}
              label={n.label}
              checked={values[n.name]}
              onChange={e => set(n.name, e.target.checked)}
            />
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit">Save changes</Button>
          <p role="status" className="text-sm text-good">
            {saved && 'Changes saved.'}
          </p>
        </div>
      </form>
    </Card>
  );
}

function Plans() {
  const { plan, setPlan, team } = useStore();
  const [notice, setNotice] = useState('');
  const current = accountPlan(plan);

  return (
    <Card as="section" title="Your plan">
      <p className="text-sm text-muted">
        {team.length} of {current.seats} seats used on {plan}.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {ACCOUNT_PLANS.map(option => {
          const selected = option.name === plan;
          const tooSmall = option.seats < team.length;
          const noteId = `plan-${option.name}`;
          return (
            <li
              key={option.name}
              className={`flex flex-col rounded-lg border p-4 ${selected ? 'border-accent bg-accent/10' : 'border-border'}`}
            >
              <h3 className="font-semibold">{option.name}</h3>
              <p className="mt-1">
                <span className="text-2xl font-semibold">
                  {money(option.price)}
                </span>{' '}
                <span className="text-sm text-muted">a month</span>
              </p>
              <p id={noteId} className="mt-1 mb-4 text-sm text-muted">
                Up to {option.seats} people
                {tooSmall && '. Remove people to use this.'}
              </p>
              <Button
                variant="secondary"
                block
                className="mt-auto"
                aria-describedby={noteId}
                // The chosen plan stays focusable after being chosen.
                aria-disabled={selected}
                disabled={tooSmall}
                onClick={() => {
                  if (selected) return;
                  setPlan(option.name);
                  setNotice(`You are now on ${option.name}.`);
                }}
              >
                {selected ? 'Current plan' : `Switch to ${option.name}`}
              </Button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-3 text-sm text-good empty:hidden">
        {notice}
      </p>
    </Card>
  );
}

function Invite({
  onClose,
  onSent,
}: {
  onClose: () => void;
  onSent: (email: string) => void;
}) {
  const { team, invite } = useStore();
  const [error, setError] = useState('');
  const [role, setRole] = useState<Role>('Viewer');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem(
      'email',
    ) as HTMLInputElement;
    const email = field.value.trim().toLowerCase();
    const problem = !EMAIL.test(email)
      ? 'Enter an email address, like name@example.com.'
      : team.some(m => m.email.toLowerCase() === email)
        ? 'That person is already in the team.'
        : '';
    setError(problem);
    if (problem) {
      field.focus();
      return;
    }
    invite(email, role);
    onSent(email);
  };

  return (
    <Dialog title="Invite someone" onClose={onClose}>
      <form noValidate onSubmit={submit} className="space-y-4">
        <Field label="Email" error={error}>
          <Input
            name="email"
            inputMode="email"
            autoComplete="off"
            data-autofocus
          />
        </Field>
        <Field label="Role" hint={ROLE_SUMMARY[role]}>
          <Select
            options={roleOptions}
            value={role}
            onChange={value => setRole(value as Role)}
          />
        </Field>
        <p className="text-sm text-muted">Demo only: no email is sent.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Send invitation</Button>
        </div>
      </form>
    </Dialog>
  );
}

function Team() {
  const { team, plan, setRole, removeMember } = useStore();
  const [inviting, setInviting] = useState(false);
  const [removing, setRemoving] = useState<Member | null>(null);
  const [notice, setNotice] = useState('');
  const inviteButton = useRef<HTMLButtonElement>(null);
  const full = team.length >= accountPlan(plan).seats;
  const owners = team.filter(m => m.role === 'Owner' && !m.pending).length;
  /** Someone has to be able to manage the workspace. */
  const onlyOwner = (m: Member) =>
    m.role === 'Owner' && !m.pending && owners === 1;

  return (
    <Card as="section" title="Team">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {full
            ? 'Every seat is taken. Choose a bigger plan to invite more people.'
            : 'The workspace always needs at least one owner.'}
        </p>
        <Button
          ref={inviteButton}
          disabled={full}
          onClick={() => setInviting(true)}
        >
          Invite someone
        </Button>
      </div>
      <p role="status" className="mb-3 text-sm text-good empty:hidden">
        {notice}
      </p>
      {/* A list, so the role and button can move under the name on a phone. */}
      <ul aria-label="Team members" className="divide-y divide-border">
        {team.map(m => (
          <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
            <Avatar name={m.name} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                {m.name}{' '}
                {m.pending && (
                  <Badge tone="accent" mark="◐">
                    Invited
                  </Badge>
                )}
              </p>
              <p className="break-all text-xs text-muted">{m.email}</p>
            </div>
            <div className="flex w-full items-center justify-between gap-4 pl-12 sm:w-auto sm:pl-0">
              <Select
                className="min-w-32"
                aria-label={`Role for ${m.name}`}
                options={roleOptions}
                value={m.role}
                disabled={onlyOwner(m)}
                onChange={value => {
                  setRole(m.id, value as Role);
                  setNotice(`${m.name} is now ${value}.`);
                }}
              />
              <Button
                variant="link"
                aria-label={`Remove ${m.name}`}
                disabled={onlyOwner(m)}
                onClick={() => setRemoving(m)}
              >
                Remove
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {inviting && (
        <Invite
          onClose={() => setInviting(false)}
          onSent={email => {
            setInviting(false);
            setNotice(`Invitation sent to ${email}.`);
          }}
        />
      )}
      {removing && (
        <Dialog
          title={`Remove ${removing.name}?`}
          onClose={() => setRemoving(null)}
        >
          <p className="text-sm">
            They will lose access to this workspace straight away.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setRemoving(null)}>
              Keep them
            </Button>
            <Button
              onClick={() => {
                removeMember(removing.id);
                setNotice(`${removing.name} was removed.`);
                setRemoving(null);
                // The button that opened this has gone with its row.
                requestAnimationFrame(() => inviteButton.current?.focus());
              }}
            >
              Remove
            </Button>
          </div>
        </Dialog>
      )}
    </Card>
  );
}

export function Settings() {
  return (
    <>
      <h1 className="page-title">Settings</h1>
      <div className="mt-4 max-w-3xl space-y-4">
        <WorkspaceForm />
        <Branding />
        <Plans />
        <Team />
      </div>
    </>
  );
}
