'use client';

import { formatHours, parseDate, WEEK, weekdayOf } from './info';
import { useNow } from './useNow';

/** Monday first, the way opening hours are usually read. */
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function HoursList() {
  const now = useNow();
  const today = now ? parseDate(now.today).getDay() : null;

  return (
    <dl className="divide-y divide-border">
      {ORDER.map(index => (
        <div
          key={index}
          className={`flex justify-between gap-4 py-2 ${
            index === today ? 'font-semibold text-accent' : ''
          }`}
        >
          <dt>
            {WEEK[index].day}
            {index === today && ' (today)'}
          </dt>
          <dd className="text-right">{formatHours(WEEK[index].hours)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TodayHours() {
  const now = useNow();
  if (!now) return <>Open Tuesday to Sunday</>;
  const { hours } = weekdayOf(now.today);
  return <>{hours ? `Today: ${formatHours(hours)}` : 'Closed today'}</>;
}
