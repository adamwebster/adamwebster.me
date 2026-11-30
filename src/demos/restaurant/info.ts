/**
 * Everything about the restaurant, in one place. The business is invented: the
 * address, phone number and email cannot reach anyone.
 */

export const restaurant = {
  name: 'The Copper Fig',
  street: '14 Example Street',
  town: 'Sampleton',
  phone: '(555) 010-0148',
  phoneHref: 'tel:+15550100148',
  email: 'hello@copperfig.example.com',
};

export const BASE = '/demos/restaurant/';

/** Opening and closing times in minutes after midnight; `null` is closed. */
type Hours = { open: number; close: number } | null;

const at = (hour: number) => hour * 60;

/** Indexed like `Date.getDay()`: Sunday first. */
export const WEEK: { day: string; hours: Hours }[] = [
  { day: 'Sunday', hours: { open: at(12), close: at(20) } },
  { day: 'Monday', hours: null },
  { day: 'Tuesday', hours: { open: at(17), close: at(22) } },
  { day: 'Wednesday', hours: { open: at(17), close: at(22) } },
  { day: 'Thursday', hours: { open: at(17), close: at(22) } },
  { day: 'Friday', hours: { open: at(12), close: at(23) } },
  { day: 'Saturday', hours: { open: at(12), close: at(23) } },
];

export function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return `${hour % 12 || 12}:${rest} ${hour < 12 ? 'am' : 'pm'}`;
}

export const formatHours = (hours: Hours) =>
  hours ? `${formatTime(hours.open)} – ${formatTime(hours.close)}` : 'Closed';

/** How far ahead a table can be booked. */
export const BOOKING_DAYS = 60;
export const MAX_PARTY = 8;

const SLOT = 30;
const LAST_SEATING = 90; // minutes before closing
const NOTICE = 60; // minutes needed for a same-day booking

/** Dates are `YYYY-MM-DD` strings in the visitor's own time zone. */
export function toDateString(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function parseDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export const weekdayOf = (value: string) => WEEK[parseDate(value).getDay()];

export function addDays(value: string, days: number) {
  const date = parseDate(value);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

/** Bookable times on `date`, given the current date and time. */
export function slotsFor(date: string, today: string, minutesNow: number) {
  const inRange = date >= today && date <= addDays(today, BOOKING_DAYS);
  const hours = inRange ? weekdayOf(date).hours : null;
  if (!hours) return [];
  const slots: number[] = [];
  for (let t = hours.open; t <= hours.close - LAST_SEATING; t += SLOT) {
    if (date !== today || t >= minutesNow + NOTICE) slots.push(t);
  }
  return slots;
}
