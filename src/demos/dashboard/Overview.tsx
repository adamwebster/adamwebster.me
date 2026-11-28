'use client';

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
import {
  Avatar,
  Card,
  EmptyState,
  ErrorState,
  fieldClass,
  Skeleton,
} from './ui';

const RANGES = [3, 6, 12] as const;

function Stat({
  label,
  value,
  change,
  goodWhenUp = true,
  against,
  trend,
}: {
  label: string;
  value: string;
  /** Signed difference, already formatted, with its direction. */
  change: { text: string; direction: number };
  goodWhenUp?: boolean;
  against: string;
  trend: number[];
}) {
  const good = change.direction > 0 === goodWhenUp;
  return (
    <Card>
      <h2 className="text-sm text-muted">{label}</h2>
      <p className="mt-1 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm text-muted">
        {change.direction === 0 ? (
          'No change'
        ) : (
          <span
            className={`inline-block rounded-full px-2 py-0.5 font-medium ${
              good ? 'bg-good/10 text-good' : 'bg-critical/10 text-critical'
            }`}
          >
            <span aria-hidden="true">{change.direction > 0 ? '▲' : '▼'} </span>
            <span className="sr-only">
              {change.direction > 0 ? 'Up ' : 'Down '}
            </span>
            {change.text}
          </span>
        )}{' '}
        {against}
      </p>
      <Sparkline values={trend} />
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
  const total = rows.reduce((sum, row) => sum + row.mrr, 0) || 1;
  return (
    <Card title="Revenue by plan this month" className="sm:col-span-2">
      <ul className="space-y-5">
        {rows.map((row, i) => (
          <li key={row.plan}>
            <div className="flex justify-between gap-3 text-sm">
              <p>
                <span className="font-medium">{row.plan}</span>{' '}
                <span className="text-muted">
                  {row.paying} {row.paying === 1 ? 'customer' : 'customers'}
                </span>
              </p>
              <p className="tabular-nums">
                <span className="font-medium">{money(row.mrr)}</span>{' '}
                <span className="text-muted">
                  {Math.round((row.mrr / total) * 100)}%
                </span>
              </p>
            </div>
            <div
              aria-hidden="true"
              className="mt-2 h-2 rounded-full bg-(--grid)"
            >
              <div
                className="widen h-full rounded-full"
                style={{
                  width: `${(row.mrr / total) * 100}%`,
                  background: `var(--series-${i + 1})`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function RecentSignups({ customers }: { customers: Customer[] }) {
  const recent = [...customers]
    .sort((a, b) => b.joined - a.joined || b.id - a.id)
    .slice(0, 5);
  return (
    <Card title="Newest signups" className="sm:col-span-2">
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
  const added = visible.map(m => PLANS.reduce((n, p) => n + m.newByPlan[p], 0));
  // Cancellations as a share of the customers paying a month earlier.
  const churnTrend = visible.map(
    m => m.cancelled / (series[m.month - 1]?.paying || 1),
  );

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
              trend={visible.map(m => m.mrr)}
            />
            <Stat
              label="Paying customers"
              value={now.paying.toLocaleString('en-US')}
              change={change(now.paying, before.paying, String)}
              against={`vs ${months} months ago`}
              trend={visible.map(m => m.paying)}
            />
            <Stat
              label="New paying customers"
              value={String(now.added)}
              change={change(now.added, before.added, String)}
              against={against}
              trend={added}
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
              trend={churnTrend}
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
            <PlanRevenue rows={revenueByPlan(customers)} />
            <RecentSignups customers={customers} />
          </div>
        )}
      </div>
    </>
  );
}
