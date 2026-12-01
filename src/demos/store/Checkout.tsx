'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Button,
  buttonStyles,
  Card,
  EmptyState,
  Field,
  Input,
  Select,
  Skeleton,
} from '@/design-system';
import { clear, Line, lineName, lineTotal, subtotal, useCart } from './cart';
import { BASE, DELIVERY, DeliveryId, deliveryPrice, money } from './products';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { email: '', name: '', street: '', city: '', postcode: '' };

const SAMPLE = {
  email: 'sam@example.com',
  name: 'Sam Sample',
  street: '1 Example Street',
  city: 'Sampleton',
  postcode: '00000',
};

type Name = keyof typeof EMPTY;

const NEEDS: Record<Name, string> = {
  email: 'Enter an email address, like name@example.com.',
  name: 'Enter the name for the delivery.',
  street: 'Enter a street address.',
  city: 'Enter a town or city.',
  postcode: 'Enter a postcode.',
};

interface Order {
  number: string;
  name: string;
  email: string;
  total: number;
  delivery: DeliveryId;
}

function Summary({ lines, delivery }: { lines: Line[]; delivery: DeliveryId }) {
  const goods = subtotal(lines);
  const carriage = deliveryPrice(delivery, goods);
  return (
    // Before the form on a narrow screen, so the total is seen first.
    <Card
      as="section"
      title="Your order"
      className="order-first self-start lg:order-none"
    >
      <ul className="space-y-2 border-b border-border pb-3 text-sm">
        {lines.map(line => (
          <li
            key={`${line.slug}-${line.choice}`}
            className="flex justify-between gap-3"
          >
            <span>
              {line.quantity} × {lineName(line)}
            </span>
            <span className="tabular-nums">{money(lineTotal(line))}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-3 space-y-1 tabular-nums">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd>{money(goods)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd>{carriage ? money(carriage) : 'Free'}</dd>
        </div>
        <div className="flex justify-between pt-2 text-lg font-semibold">
          <dt>Total</dt>
          <dd>{money(goods + carriage)}</dd>
        </div>
      </dl>
    </Card>
  );
}

function Confirmation({ order }: { order: Order }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <Card className="rise mx-auto max-w-xl text-center">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="tick">
        <circle cx="24" cy="24" r="22" pathLength="1" />
        <path d="m15 25 6 6 12-13" pathLength="1" />
      </svg>
      <h1 ref={heading} tabIndex={-1} className="display text-3xl">
        Thank you, {order.name.split(' ')[0]}
      </h1>
      <p className="mt-3">
        Order {order.number} for {money(order.total)} is in.{' '}
        {order.delivery === 'pickup'
          ? 'It will wait for you at the shop.'
          : 'It will be on its way soon.'}
      </p>
      <p className="mt-3 text-muted">
        This is a demo, so nothing was charged, sent or saved. A real shop would
        email a receipt to {order.email}.
      </p>
      <Link href={BASE} className={buttonStyles({ className: 'mt-6' })}>
        Back to the shop
      </Link>
    </Card>
  );
}

/** Made up, and different each time. */
const orderNumber = () => `TT-${String(Date.now()).slice(-5)}`;

/** An order that is checked in the browser and never sent anywhere. */
export function Checkout() {
  const lines = useCart();
  const [values, setValues] = useState(EMPTY);
  const [delivery, setDelivery] = useState<DeliveryId>('standard');
  const [submitted, setSubmitted] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  if (order) return <Confirmation order={order} />;
  if (!lines) return <Skeleton className="h-96" />;
  if (!lines.length) {
    return (
      <>
        <h1 className="display mb-4 text-4xl">Checkout</h1>
        <EmptyState
          title="There is nothing to check out"
          action={
            <Link href={BASE} className={buttonStyles()}>
              Browse the shop
            </Link>
          }
        >
          Add something to your cart first.
        </EmptyState>
      </>
    );
  }

  const collecting = delivery === 'pickup';
  const required: Name[] = collecting
    ? ['email', 'name']
    : ['email', 'name', 'street', 'city', 'postcode'];
  const invalid = required.filter(name =>
    name === 'email' ? !EMAIL.test(values.email.trim()) : !values[name].trim(),
  );
  const goods = subtotal(lines);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (invalid.length) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${invalid[0]}"]`)
        ?.focus();
      return;
    }
    setOrder({
      number: orderNumber(),
      name: values.name.trim(),
      email: values.email.trim(),
      total: goods + deliveryPrice(delivery, goods),
      delivery,
    });
    clear();
  };

  const field = (name: Name, label: string, className?: string) => (
    <Field
      label={label}
      className={className}
      error={submitted && invalid.includes(name) ? NEEDS[name] : undefined}
    >
      <Input
        name={name}
        type={name === 'email' ? 'email' : 'text'}
        required
        autoComplete="off"
        value={values[name]}
        onChange={event =>
          setValues(v => ({ ...v, [name]: event.target.value }))
        }
      />
    </Field>
  );

  return (
    <>
      <h1 className="display text-4xl">Checkout</h1>
      <p className="mt-2 text-sm text-muted">
        Demo checkout: nothing is charged, sent or saved.{' '}
        <Button variant="link" onClick={() => setValues(SAMPLE)}>
          Fill with sample details
        </Button>
      </p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <form noValidate onSubmit={submit} className="space-y-4">
          <Card as="section" title="Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              {field('email', 'Email')}
              {field('name', 'Full name')}
            </div>
          </Card>
          <Card as="section" title="Delivery">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Method" className="sm:col-span-2">
                <Select
                  name="delivery"
                  value={delivery}
                  onChange={value => setDelivery(value as DeliveryId)}
                  options={DELIVERY.map(option => {
                    const price = deliveryPrice(option.id, goods);
                    return {
                      value: option.id,
                      label: `${option.label} (${price ? money(price) : 'free'})`,
                    };
                  })}
                />
              </Field>
              {!collecting && (
                <>
                  {field('street', 'Street address', 'sm:col-span-2')}
                  {field('city', 'Town or city')}
                  {field('postcode', 'Postcode')}
                </>
              )}
            </div>
          </Card>
          <Card as="section" title="Payment">
            {/* No card fields, so nobody types a real card number here. */}
            <p className="text-sm text-muted">
              A demo card is already chosen. A real shop would hand payment to a
              payment provider.
            </p>
          </Card>
          <Button type="submit" block>
            Place order
          </Button>
        </form>
        <Summary lines={lines} delivery={delivery} />
      </div>
    </>
  );
}
