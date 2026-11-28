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
import { buttonClass, fieldClass, secondaryButtonClass } from './styles';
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
type Field = keyof Values;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const longDate = (value: string) =>
  parseDate(value).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

function FormField({
  id,
  label,
  error,
  hint,
  className = '',
  children,
}: {
  id: Field;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (props: {
    id: string;
    name: Field;
    className: string;
    'aria-invalid': boolean;
    'aria-describedby': string | undefined;
  }) => React.ReactNode;
}) {
  const message = error ?? hint;
  const messageId = `booking-${id}-message`;
  return (
    <div className={className}>
      <label htmlFor={`booking-${id}`} className="mb-1 block font-medium">
        {label}
      </label>
      {children({
        id: `booking-${id}`,
        name: id,
        className: `${fieldClass} ${error ? 'border-critical' : 'border-border'}`,
        'aria-invalid': Boolean(error),
        'aria-describedby': message ? messageId : undefined,
      })}
      {message && (
        <p
          id={messageId}
          className={`mt-1 text-sm ${error ? 'text-critical' : 'text-muted'}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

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
    <div className="rise rounded-2xl border border-border bg-background p-6">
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
      <button
        type="button"
        className={`mt-5 ${secondaryButtonClass}`}
        onClick={onReset}
      >
        Make another booking
      </button>
    </div>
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

  const problems: Partial<Record<Field, string>> = {};
  if (!values.date) problems.date = 'Choose a date.';
  else if (dateError) problems.date = dateError;
  if (!time) problems.time = 'Choose a time.';
  if (!values.name.trim()) problems.name = 'Enter a name for the booking.';
  if (!EMAIL.test(values.email.trim())) {
    problems.email = 'Enter an email address, like name@example.com.';
  }
  // Date problems show at once; the rest wait until the form is submitted.
  const errors: typeof problems = submitted ? problems : { date: dateError };

  const set = (event: { target: { name: string; value: string } }) => {
    const { name, value } = event.target;
    setValues(v => ({ ...v, [name]: value }));
  };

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
        <button
          type="button"
          className="text-accent underline"
          onClick={fillSample}
        >
          Fill with sample details
        </button>
      </p>
      <FormField id="date" label="Date" error={errors.date}>
        {props => (
          <input
            {...props}
            type="date"
            required
            min={now?.today}
            max={last || undefined}
            value={values.date}
            onChange={set}
          />
        )}
      </FormField>
      <FormField
        id="time"
        label="Time"
        error={errors.time}
        hint={slots.length ? undefined : 'Choose an open day to see times.'}
      >
        {props => (
          <select {...props} required value={time} onChange={set}>
            <option value="">Select a time</option>
            {slots.map(slot => (
              <option key={slot} value={slot}>
                {formatTime(slot)}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <FormField
        id="guests"
        label="Guests"
        hint={`For more than ${MAX_PARTY}, call ${restaurant.phone}.`}
        className="sm:col-span-2"
      >
        {props => (
          <select {...props} value={values.guests} onChange={set}>
            {Array.from({ length: MAX_PARTY }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        )}
      </FormField>
      <FormField id="name" label="Name" error={errors.name}>
        {props => (
          <input
            {...props}
            required
            autoComplete="off"
            value={values.name}
            onChange={set}
          />
        )}
      </FormField>
      <FormField id="email" label="Email" error={errors.email}>
        {props => (
          <input
            {...props}
            type="email"
            required
            autoComplete="off"
            value={values.email}
            onChange={set}
          />
        )}
      </FormField>
      <FormField id="notes" label="Notes (optional)" className="sm:col-span-2">
        {props => (
          <textarea {...props} rows={3} value={values.notes} onChange={set} />
        )}
      </FormField>
      <div className="sm:col-span-2">
        {/* Disabled until the script runs, so details never end up in a URL. */}
        <button type="submit" className={buttonClass} disabled={!now}>
          Request table
        </button>
      </div>
    </form>
  );
}
