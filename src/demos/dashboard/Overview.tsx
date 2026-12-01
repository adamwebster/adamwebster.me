'use client';

import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Select,
  Skeleton,
} from '@/design-system';
import Link from 'next/link';
import { useState } from 'react';
import { LineChart, Sparkline, StackedColumns } from './charts';
import {
  CURRENT_MONTH,
  Customer,
  money,
  monthLabel,
  monthlySeries,
  PLANS,
  revenueByPlan,
  summarize,
} from './data';
import { Scenario, useSimulatedRequest, useStore } from './store';
import { Avatar } from './ui';

const RANGES = [3, 6, 12] as const;

type Change = { text: string; direction: number };

function ChangePill({
  change,
  goodWhenUp = true,
}: {
  /** Signed difference, already formatted, with its direction. */
  change: Change;
  goodWhenUp?: boolean;
}) {
  if (change.direction === 0) {
    return <span className="text-muted">No change</span>;
  }
  const good = change.direction > 0 === goodWhenUp;
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 font-medium ${
        good ? 'bg-good/10 text-good' : 'bg-critical/10 text-critical'
      }`}
    >
      <span aria-hidden="true">{change.direction > 0 ? '▲' : '▼'} </span>
      <span className="sr-only">{change.direction > 0 ? 'Up ' : 'Down '}</span>
      {change.text}
    </span>
  );
}

function Stat({
  label,
  icon,
  value,
  change,
  goodWhenUp,
  against,
  trend,
}: {
  label: string;
  /** The path of a small decorative picture. */
  icon: string;
  value: string;
  change: Change;
  goodWhenUp?: boolean;
  against: string;
  trend: number[];
}) {
  return (
    <Card as="section" className="rise flex flex-1 flex-col justify-center">
      <div className="flex items-center gap-3">
        <span className="stat-icon inline-flex size-9 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={icon} />
          </svg>
        </span>
        <h2 className="text-sm text-muted">{label}</h2>
      </div>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        <Sparkline values={trend} className="w-24 shrink-0" />
      </div>
      <p className="mt-2 text-sm">
        <ChangePill change={change} goodWhenUp={goodWhenUp} />{' '}
        <span className="text-xs text-muted">{against}</span>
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

function PlanRevenue({ rows }: { rows: ReturnType<typeof revenueByPlan> }) {
  const sum = rows.reduce((n, row) => n + row.mrr, 0);
  const total = sum || 1;
  // Each plan's slice of a ring that measures 100 all the way round.
  const slices = rows.map((row, i) => ({
    plan: row.plan,
    length: (row.mrr / total) * 100,
    start: (rows.slice(0, i).reduce((n, r) => n + r.mrr, 0) / total) * 100,
  }));
  return (
    <Card
      as="section"
      title="Revenue by plan this month"
      className="rise flex flex-col sm:col-span-2"
    >
      <div className="flex flex-1 flex-wrap items-center justify-center gap-8">
        <div className="relative size-44 shrink-0">
          <svg viewBox="0 0 42 42" className="size-full" aria-hidden="true">
            <g transform="rotate(-90 21 21)" fill="none" strokeWidth={5}>
              <circle cx={21} cy={21} r={15.9155} stroke="var(--grid)" />
              {slices.map((slice, i) =>
                slice.length ? (
                  <circle
                    key={slice.plan}
                    className="sweep"
                    cx={21}
                    cy={21}
                    r={15.9155}
                    stroke={`var(--series-${i + 1})`}
                    // A little of the surface separates the slices.
                    strokeDasharray={`${Math.max(slice.length - 0.6, 0.1)} 100`}
                    strokeDashoffset={-slice.start}
                  />
                ) : null,
              )}
            </g>
          </svg>
          <p className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold tracking-tight">
              {money(sum)}
            </span>
            <span className="text-xs text-muted">All plans</span>
          </p>
        </div>
        <ul className="min-w-56 flex-1 divide-y divide-border">
          {rows.map((row, i) => (
            <li key={row.plan} className="flex items-center gap-3 py-3 text-sm">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-sm"
                style={{ background: `var(--series-${i + 1})` }}
              />
              <p className="flex-1">
                <span className="block font-medium">{row.plan}</span>
                <span className="text-muted">
                  {row.paying} {row.paying === 1 ? 'customer' : 'customers'}
                </span>
              </p>
              <p className="text-right tabular-nums">
                <span className="block font-medium">{money(row.mrr)}</span>
                <span className="text-muted">
                  {Math.round((row.mrr / total) * 100)}%
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

/** An invented target, to show progress towards one. */
const GOAL = 25000;

function Goal({ mrr, monthly }: { mrr: number; monthly: number }) {
  const share = Math.min(mrr / GOAL, 1);
  const left = Math.max(GOAL - mrr, 0);
  const months = monthly > 0 ? Math.ceil(left / monthly) : null;
  return (
    <Card
      as="section"
      title="Revenue goal"
      className="rise flex flex-col sm:col-span-2"
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative w-full max-w-64">
          <svg viewBox="0 0 120 66" className="w-full" aria-hidden="true">
            <g fill="none" strokeWidth={10} strokeLinecap="round">
              <path d="M10 60a50 50 0 0 1 100 0" stroke="var(--grid)" />
              <path
                className="sweep"
                d="M10 60a50 50 0 0 1 100 0"
                pathLength={100}
                stroke="var(--series-1)"
                strokeDasharray={`${share * 100} 100`}
              />
            </g>
          </svg>
          <p className="absolute inset-x-0 bottom-0 text-center text-4xl font-semibold tracking-tight">
            {Math.floor(share * 100)}%
          </p>
        </div>
        <p className="mt-4 text-center">
          <span className="font-medium">{money(mrr)}</span>{' '}
          <span className="text-muted">of {money(GOAL)} a month</span>
        </p>
        <p className="mt-1 text-center text-sm text-muted">
          {!left
            ? 'Goal reached.'
            : months
              ? `${money(left)} to go, about ${months} ${months === 1 ? 'month' : 'months'} at the recent pace.`
              : `${money(left)} to go.`}
        </p>
      </div>
    </Card>
  );
}

function RecentSignups({ customers }: { customers: Customer[] }) {
  const recent = [...customers]
    .sort((a, b) => b.joined - a.joined || b.id - a.id)
    .slice(0, 5);
  return (
    <Card as="section" title="Newest signups" className="rise sm:col-span-2">
      <ul className="divide-y divide-border">
        {recent.map(c => (
          <li key={c.id} className="flex items-center gap-3 py-2">
            <Avatar name={c.company} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{c.company}</p>
              <p className="text-sm text-muted">
                {c.plan} · {c.status}
              </p>
            </div>
            <p className="text-sm text-muted">{monthLabel(c.joined)}</p>
          </li>
        ))}
      </ul>
      <Link
        href="/demos/dashboard/customers/"
        className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
      >
        View all customers
      </Link>
    </Card>
  );
}

export function Overview() {
  const { customers, scenario, setScenario, team } = useStore();
  const owner = team.find(member => member.role === 'Owner');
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
  const added = visible.map(m => PLANS.reduce((n, p) => n + m.newByPlan[p], 0));
  // Cancellations as a share of the customers paying a month earlier.
  const churnTrend = visible.map(
    m => m.cancelled / (series[m.month - 1]?.paying || 1),
  );

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="mt-1 text-sm text-muted">
            {owner && `Welcome back, ${owner.name.split(' ')[0]}. `}Figures run
            through {monthLabel(CURRENT_MONTH, 'long')}.
          </p>
        </div>
        <Field label="Date range" quiet>
          <Select
            options={RANGES.map(r => ({
              value: String(r),
              label: `Last ${r} months`,
            }))}
            value={String(range)}
            onChange={value =>
              setRange(Number(value) as (typeof RANGES)[number])
            }
          />
        </Field>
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
            <Skeleton className="h-96 sm:col-span-2 xl:col-span-3" />
            <Skeleton className="h-96 sm:col-span-2 xl:col-span-1" />
            <Skeleton className="h-80 sm:col-span-2" />
            <Skeleton className="h-80 sm:col-span-2" />
          </div>
        ) : shownScenario === 'error' ? (
          <ErrorState
            title="We couldn’t load this data"
            action={
              <Button variant="secondary" onClick={() => setScenario('sample')}>
                Try again
              </Button>
            }
          >
            This is a simulated error. In a real product, check your connection
            and try again.
          </ErrorState>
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
            <Card
              as="section"
              className="feature rise sm:col-span-2 xl:col-span-3"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-sm text-muted">
                    Monthly recurring revenue
                  </h2>
                  <p className="mt-1 text-5xl font-semibold tracking-tight">
                    {money(now.mrr)}
                  </p>
                </div>
                <p className="pb-1 text-sm">
                  <ChangePill change={change(now.mrr, before.mrr, money)} />{' '}
                  <span className="text-muted">vs {months} months ago</span>
                </p>
              </div>
              <div className="mt-6">
                <LineChart
                  zoom
                  height={340}
                  label="Monthly recurring revenue"
                  labels={labels}
                  values={visible.map(m => m.mrr)}
                  format={money}
                />
              </div>
            </Card>
            <div className="flex flex-col gap-4 sm:col-span-2 lg:flex-row xl:col-span-1 xl:flex-col">
              <Stat
                label="Paying customers"
                icon="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M19 15a7 7 0 0 1 3 6"
                value={now.paying.toLocaleString('en-US')}
                change={change(now.paying, before.paying, String)}
                against={`vs ${months} months ago`}
                trend={visible.map(m => m.paying)}
              />
              <Stat
                label="New paying customers"
                icon="M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21a7 7 0 0 1 14 0M19 8v6M16 11h6"
                value={String(now.added)}
                change={change(now.added, before.added, String)}
                against={against}
                trend={added}
              />
              <Stat
                label="Average monthly churn"
                icon="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"
                value={`${(now.churn * 100).toFixed(1)}%`}
                change={change(
                  Math.round(now.churn * 1000),
                  Math.round(before.churn * 1000),
                  n => `${(n / 10).toFixed(1)} points`,
                )}
                goodWhenUp={false}
                against={against}
                trend={churnTrend}
              />
            </div>
            <Card
              as="section"
              title="New customers by plan"
              className="rise sm:col-span-2"
            >
              <StackedColumns
                label="New customers by plan"
                totalLabel="new"
                labels={labels}
                series={PLANS.map(plan => ({
                  name: plan,
                  values: visible.map(m => m.newByPlan[plan]),
                }))}
              />
            </Card>
            <PlanRevenue rows={revenueByPlan(customers)} />
            <RecentSignups customers={customers} />
            <Goal mrr={now.mrr} monthly={(now.mrr - before.mrr) / months} />
          </div>
        )}
      </div>
    </>
  );
}
