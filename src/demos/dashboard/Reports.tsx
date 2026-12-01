'use client';

import {
  Button,
  Card,
  EmptyState,
  Field,
  Select,
  Table,
} from '@/design-system';
import { useState } from 'react';
import { StackedColumns } from './charts';
import { downloadCsv } from './csv';
import { money, monthLabel } from './data';
import { Loaded } from './Loaded';
import {
  RETENTION_AFTER,
  retentionCohorts,
  revenueByPlanOver,
  revenueMovement,
} from './reporting';
import { useStore } from './store';

const RANGES = [6, 12, 23] as const;

const signed = (value: number) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${money(Math.abs(value))}`;

export function Reports() {
  const { customers } = useStore();
  const [range, setRange] = useState<number>(12);

  const movement = revenueMovement(customers, range);
  const labels = movement.map(m => monthLabel(m.month));
  const cohorts = retentionCohorts(customers);
  const gained = movement.reduce((sum, m) => sum + m.gained, 0);
  const lost = movement.reduce((sum, m) => sum + m.lost, 0);

  const exportCsv = () =>
    downloadCsv('revenue-report.csv', [
      [
        'Month',
        'New revenue (USD)',
        'Lost revenue (USD)',
        'Net change (USD)',
        'Monthly recurring revenue (USD)',
      ],
      ...movement.map(m => [
        monthLabel(m.month, 'long'),
        m.gained,
        m.lost,
        m.gained - m.lost,
        m.mrr,
      ]),
    ]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="page-title">Reports</h1>
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Date range" quiet>
            <Select
              options={RANGES.map(r => ({
                value: String(r),
                label: r === 23 ? 'All history' : `Last ${r} months`,
              }))}
              value={String(range)}
              onChange={value => setRange(Number(value))}
            />
          </Field>
          <Button
            variant="secondary"
            disabled={!customers.length}
            onClick={exportCsv}
          >
            Export CSV
          </Button>
        </div>
      </div>

      <div className="mt-4">
        <Loaded>
          {customers.length === 0 ? (
            <EmptyState title="Nothing to report yet">
              Reports appear once you have your first customer.
            </EmptyState>
          ) : (
            <div className="space-y-4">
              <dl className="grid gap-4 sm:grid-cols-3">
                {[
                  ['Revenue added', signed(gained)],
                  ['Revenue lost', signed(-lost)],
                  ['Net change', signed(gained - lost)],
                ].map(([term, value]) => (
                  <Card key={term} className="rise">
                    <dt className="text-sm text-muted">{term}</dt>
                    <dd className="mt-1 text-3xl font-semibold tracking-tight">
                      {value}
                    </dd>
                    <dd className="mt-1 text-xs text-muted">
                      in monthly revenue, over this period
                    </dd>
                  </Card>
                ))}
              </dl>

              <Card as="section" title="Revenue by plan (USD)" className="rise">
                <StackedColumns
                  label="Revenue by plan"
                  totalLabel="a month"
                  format={money}
                  labels={labels}
                  series={revenueByPlanOver(
                    customers,
                    movement.map(m => m.month),
                  )}
                />
              </Card>

              <Card as="section" title="Revenue movement" className="rise">
                <Table caption="Revenue movement by month" compact>
                  <thead>
                    <tr>
                      <th scope="col">Month</th>
                      <th
                        scope="col"
                        className="hidden text-right sm:table-cell"
                      >
                        New
                      </th>
                      <th
                        scope="col"
                        className="hidden text-right sm:table-cell"
                      >
                        Lost
                      </th>
                      <th scope="col" className="text-right">
                        Net
                      </th>
                      <th scope="col" className="text-right">
                        Recurring
                      </th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {[...movement].reverse().map(m => (
                      <tr key={m.month}>
                        <th scope="row">{monthLabel(m.month)}</th>
                        <td className="hidden text-right sm:table-cell">
                          {signed(m.gained)}
                        </td>
                        <td className="hidden text-right sm:table-cell">
                          {signed(-m.lost)}
                        </td>
                        <td className="text-right">
                          {signed(m.gained - m.lost)}
                        </td>
                        <td className="text-right">{money(m.mrr)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>

              <Card as="section" title="Retention" className="rise">
                <p className="mb-3 text-sm text-muted">
                  The share of customers still paying, grouped by the quarter
                  they started. A dash means it is too soon to say.
                </p>
                <Table caption="Retention by starting quarter" compact>
                  <thead>
                    <tr>
                      <th scope="col">Started</th>
                      <th
                        scope="col"
                        className="hidden text-right sm:table-cell"
                      >
                        Customers
                      </th>
                      {RETENTION_AFTER.map(after => (
                        <th key={after} scope="col" className="text-center">
                          {after} mo
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {cohorts.map(cohort => (
                      <tr key={cohort.label}>
                        <th scope="row">{cohort.label}</th>
                        <td className="hidden text-right sm:table-cell">
                          {cohort.size}
                        </td>
                        {cohort.retained.map((share, i) => (
                          <td key={i} className="p-0.5 text-center">
                            {share === null ? (
                              <span className="text-muted">
                                <span aria-hidden="true">—</span>
                                <span className="sr-only">Too soon</span>
                              </span>
                            ) : (
                              // Stronger colour for more kept. It stays pale
                              // enough for the figure to be read over it.
                              <span
                                className="block rounded py-1.5"
                                style={{
                                  background: `color-mix(in oklab, var(--series-1) ${Math.round(share * share * 35)}%, transparent)`,
                                }}
                              >
                                {Math.round(share * 100)}%
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </div>
          )}
        </Loaded>
      </div>
    </>
  );
}
