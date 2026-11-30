'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  addDays,
  BOOKING_DAYS,
  formatTime,
  MAX_PARTY,
  parseDate,
  restaurant,
  slotsFor,
  weekdayOf,
} from './info';
import {
  Button,
  Card,
  DatePicker,
  Field,
  Input,
  Select,
  Textarea,
} from '@/design-system';
import { useNow } from './useNow';

const EMPTY = {
  date: '',
  time: '',
  guests: '2',
  name: '',
  email: '',
  notes: '',
};

type Values = typeof EMPTY;
type Name = keyof Values;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const longDate = (value: string) =>
  parseDate(value).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

function Confirmation({
  booking,
  onReset,
}: {
  booking: Values;
  onReset: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <Card tone="inset" className="rise rounded-2xl">
      <h3 ref={heading} tabIndex={-1} className="display text-2xl">
        Your table is requested
      </h3>
      <p className="mt-3">
        {booking.name.trim()}, your request is for {booking.guests}{' '}
        {booking.guests === '1' ? 'guest' : 'guests'} on{' '}
        {longDate(booking.date)} at {formatTime(Number(booking.time))}.
      </p>
      <p className="mt-3 text-muted">
        This is a demo, so nothing was sent and no table is held. On a real
        site, a confirmation would go to {booking.email.trim()}.
      </p>
      <Button variant="secondary" className="mt-5" onClick={onReset}>
        Make another booking
      </Button>
    </Card>
  );
}

/** A booking request that is checked in the browser and never sent anywhere. */
export function BookingForm() {
  const now = useNow();
  const [values, setValues] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState<Values | null>(null);

  const last = now ? addDays(now.today, BOOKING_DAYS) : '';
  const slots = now ? slotsFor(values.date, now.today, now.minutes) : [];
  // A time chosen for another day may not exist on this one.
  const time = slots.includes(Number(values.time)) ? values.time : '';

  let dateError: string | undefined;
  if (now && values.date) {
    if (values.date < now.today || values.date > last) {
      dateError = `Choose a date in the next ${BOOKING_DAYS} days.`;
    } else if (!weekdayOf(values.date).hours) {
      dateError = `We are closed on ${weekdayOf(values.date).day}s. Please choose another day.`;
    } else if (!slots.length) {
      dateError =
        'No tables are left to book today. Please choose another day.';
    }
  }

  const problems: Partial<Record<Name, string>> = {};
  if (!values.date) problems.date = 'Choose a date.';
  else if (dateError) problems.date = dateError;
  if (!time) problems.time = 'Choose a time.';
  if (!values.name.trim()) problems.name = 'Enter a name for the booking.';
  if (!EMAIL.test(values.email.trim())) {
    problems.email = 'Enter an email address, like name@example.com.';
  }
  // Date problems show at once; the rest wait until the form is submitted.
  const errors: typeof problems = submitted ? problems : { date: dateError };

  const set = (name: Name) => (value: string) =>
    setValues(v => ({ ...v, [name]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    // Listed in the order the fields appear.
    const invalid = (['date', 'time', 'name', 'email'] as const).find(
      field => problems[field],
    );
    if (invalid) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${invalid}"]`)
        ?.focus();
    } else {
      setBooking({ ...values, time });
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setSubmitted(false);
    setBooking(null);
  };

  const fillSample = () => {
    if (!now) return;
    // The first open day after today.
    let date = addDays(now.today, 1);
    while (!weekdayOf(date).hours) date = addDays(date, 1);
    const times = slotsFor(date, now.today, now.minutes);
    setValues({
      date,
      time: String(times[Math.floor(times.length / 2)]),
      guests: '2',
      name: 'Sam Sample',
      email: 'sam@example.com',
      notes: 'A table by the window, if one is free.',
    });
  };

  if (booking) return <Confirmation booking={booking} onReset={reset} />;

  return (
    <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <p className="text-sm text-muted sm:col-span-2">
        Demo form: nothing is sent or saved.{' '}
        <Button variant="link" onClick={fillSample}>
          Fill with sample details
        </Button>
      </p>
      <Field label="Date" error={errors.date}>
        <DatePicker
          name="date"
          min={now?.today}
          max={last || undefined}
          disabled={!now}
          value={values.date}
          onChange={set('date')}
        />
      </Field>
      <Field
        label="Time"
        error={errors.time}
        hint={slots.length ? undefined : 'Pick an open day first.'}
      >
        <Select
          name="time"
          required
          placeholder="Select a time"
          value={time}
          onChange={set('time')}
          options={slots.map(slot => ({
            value: String(slot),
            label: formatTime(slot),
          }))}
        />
      </Field>
      <Field
        label="Guests"
        hint={`For more than ${MAX_PARTY}, call ${restaurant.phone}.`}
        className="sm:col-span-2"
      >
        <Select
          name="guests"
          value={values.guests}
          onChange={set('guests')}
          options={Array.from({ length: MAX_PARTY }, (_, i) => ({
            value: String(i + 1),
            label: String(i + 1),
          }))}
        />
      </Field>
      <Field label="Name" error={errors.name}>
        <Input
          name="name"
          required
          autoComplete="off"
          value={values.name}
          onChange={e => set('name')(e.target.value)}
        />
      </Field>
      <Field label="Email" error={errors.email}>
        <Input
          name="email"
          type="email"
          required
          autoComplete="off"
          value={values.email}
          onChange={e => set('email')(e.target.value)}
        />
      </Field>
      <Field label="Notes (optional)" className="sm:col-span-2">
        <Textarea
          name="notes"
          rows={3}
          value={values.notes}
          onChange={e => set('notes')(e.target.value)}
        />
      </Field>
      <div className="sm:col-span-2">
        {/* Disabled until the script runs, so details never end up in a URL. */}
        <Button type="submit" disabled={!now}>
          Request table
        </Button>
      </div>
    </form>
  );
}
