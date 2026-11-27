'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LineChart, StackedColumns } from './charts';
import {
  CURRENT_MONTH,
  money,
  monthLabel,
  monthlySeries,
  PLANS,
  summarize,
} from './data';
import { Scenario, useSimulatedRequest, useStore } from './store';
import { Card, EmptyState, ErrorState, fieldClass, Skeleton } from './ui';

const RANGES = [3, 6, 12] as const;

function Stat({
  label,
  value,
  change,
  goodWhenUp = true,
  against,
}: {
  label: string;
  value: string;
  /** Signed difference, already formatted, with its direction. */
  change: { text: string; direction: number };
  goodWhenUp?: boolean;
  against: string;
}) {
  const good = change.direction > 0 === goodWhenUp;
  return (
    <Card>
      <h2 className="text-sm text-muted">{label}</h2>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
      <p className="mt-2 text-sm text-muted">
        {change.direction === 0 ? (
          'No change'
        ) : (
          <span className={good ? 'text-good' : 'text-critical'}>
            <span aria-hidden="true">{change.direction > 0 ? '▲' : '▼'} </span>
            <span className="sr-only">
              {change.direction > 0 ? 'Up ' : 'Down '}
            </span>
            {change.text}
          </span>
        )}{' '}
        {against}
      </p>
    </Card>
  );
}

function change(now: number, before: number, format: (n: number) => string) {
  const difference = now - before;
  return {
    text: format(Math.abs(difference)),
    direction: Math.sign(difference),
  };
}

export function Overview() {
  const { customers, scenario, setScenario } = useStore();
  const [range, setRange] = useState<(typeof RANGES)[number]>(6);
  const { shown, pending } = useSimulatedRequest(
    `${range}:${scenario}` as `${number}:${Scenario}`,
  );

  const [shownRange, shownScenario] = shown?.split(':') ?? [];
  const months = Number(shownRange ?? range);
  const series = monthlySeries(customers);
  const visible = series.slice(-months);
  const now = summarize(series, CURRENT_MONTH, months);
  const before = summarize(series, CURRENT_MONTH - months, months);
  const labels = visible.map(m => monthLabel(m.month));
  const against = `vs previous ${months} months`;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-sm text-muted">
            Through {monthLabel(CURRENT_MONTH, 'long')}
          </p>
        </div>
        <label className="text-sm">
          <span className="mb-1 block text-muted">Date range</span>
          <select
            className={fieldClass}
            value={range}
            onChange={e =>
              setRange(Number(e.target.value) as (typeof RANGES)[number])
            }
          >
            {RANGES.map(r => (
              <option key={r} value={r}>
                Last {r} months
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="sr-only" role="status">
        {pending ? 'Loading' : 'Data loaded'}
      </p>

      <div
        aria-busy={pending}
        className={`mt-6 transition-opacity ${pending && shown ? 'opacity-50' : ''}`}
      >
        {!shown ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map(i => (
              <Skeleton key={i} className="h-32" />
            ))}
            <Skeleton className="h-80 sm:col-span-2" />
            <Skeleton className="h-80 sm:col-span-2" />
          </div>
        ) : shownScenario === 'error' ? (
          <ErrorState onRetry={() => setScenario('sample')} />
        ) : customers.length === 0 ? (
          <EmptyState title="No customers yet">
            Charts appear once you have your first customer.{' '}
            <Link
              href="/demos/dashboard/customers/"
              className="text-accent underline"
            >
              Add a customer
            </Link>
          </EmptyState>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat
              label="Monthly recurring revenue"
              value={money(now.mrr)}
              change={change(now.mrr, before.mrr, money)}
              against={`vs ${months} months ago`}
            />
            <Stat
              label="Paying customers"
              value={now.paying.toLocaleString('en-US')}
              change={change(now.paying, before.paying, String)}
              against={`vs ${months} months ago`}
            />
            <Stat
              label="New paying customers"
              value={String(now.added)}
              change={change(now.added, before.added, String)}
              against={against}
            />
            <Stat
              label="Average monthly churn"
              value={`${(now.churn * 100).toFixed(1)}%`}
              change={change(
                Math.round(now.churn * 1000),
                Math.round(before.churn * 1000),
                n => `${(n / 10).toFixed(1)} points`,
              )}
              goodWhenUp={false}
              against={against}
            />
            <Card title="Recurring revenue (USD)" className="sm:col-span-2">
              <LineChart
                label="Monthly recurring revenue"
                labels={labels}
                values={visible.map(m => m.mrr)}
                format={money}
              />
            </Card>
            <Card title="New customers by plan" className="sm:col-span-2">
              <StackedColumns
                label="New customers by plan"
                labels={labels}
                series={PLANS.map(plan => ({
                  name: plan,
                  values: visible.map(m => m.newByPlan[plan]),
                }))}
              />
            </Card>
          </div>
        )}
      </div>
    </>
  );
}
