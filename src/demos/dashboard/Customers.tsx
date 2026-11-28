'use client';

import { useState } from 'react';
import { AddCustomer, CustomerDetail } from './CustomerDialogs';
import {
  Customer,
  money,
  monthLabel,
  PLAN_PRICE,
  PLANS,
  Status,
  STATUSES,
} from './data';
import { useSimulatedRequest, useStore } from './store';
import {
  Avatar,
  buttonClass,
  EmptyState,
  ErrorState,
  fieldClass,
  primaryButtonClass,
  Skeleton,
} from './ui';

const PAGE_SIZE = 10;

type SortKey = 'company' | 'plan' | 'price' | 'joined';
const COLUMNS: { key: SortKey | 'status'; label: string; className: string }[] =
  [
    { key: 'company', label: 'Company', className: '' },
    { key: 'plan', label: 'Plan', className: 'hidden sm:table-cell' },
    { key: 'status', label: 'Status', className: '' },
    { key: 'price', label: 'Monthly', className: 'hidden md:table-cell' },
    { key: 'joined', label: 'Signed up', className: 'hidden md:table-cell' },
  ];

const sortValue: Record<SortKey, (c: Customer) => string | number> = {
  company: c => c.company,
  plan: c => PLANS.indexOf(c.plan),
  price: c => PLAN_PRICE[c.plan],
  joined: c => c.joined,
};

const STATUS_MARK: Record<Status, { icon: string; className: string }> = {
  Active: { icon: '●', className: 'bg-good/10 text-good' },
  Trial: { icon: '◐', className: 'bg-accent/10 text-accent' },
  Cancelled: { icon: '○', className: 'bg-muted/10 text-muted' },
};

export function Customers() {
  const { customers, scenario, setScenario } = useStore();
  const { shown, pending } = useSimulatedRequest(scenario);
  const [search, setSearch] = useState('');
  const [plan, setPlan] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({
    key: 'joined',
    ascending: false,
  });
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');

  const query = search.trim().toLowerCase();
  const matches = customers
    .filter(
      c =>
        (!query || `${c.company} ${c.email}`.toLowerCase().includes(query)) &&
        (!plan || c.plan === plan) &&
        (!status || c.status === status),
    )
    .sort((a, b) => {
      const x = sortValue[sort.key](a);
      const y = sortValue[sort.key](b);
      const order =
        typeof x === 'string' ? x.localeCompare(String(y)) : x - Number(y);
      // Within a tie, the most recently added customer comes first.
      return (sort.ascending ? order : -order) || b.id - a.id;
    });
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const rows = matches.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);
  const detail = customers.find(c => c.id === selected);

  const filter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPage(0);
  };
  const clearFilters = () => {
    setSearch('');
    setPlan('');
    setStatus('');
    setPage(0);
  };

  const select = (
    label: string,
    value: string,
    options: readonly string[],
    onChange: (value: string) => void,
  ) => (
    <label className="text-sm">
      <span className="mb-1 block text-muted">{label}</span>
      <select
        className={fieldClass}
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        <option value="">All</option>
        {options.map(option => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Customers</h1>
        <button
          type="button"
          className={primaryButtonClass}
          onClick={() => setAdding(true)}
        >
          Add customer
        </button>
      </div>

      <p role="status" className="mt-2 text-sm text-good empty:hidden">
        {notice}
      </p>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="grow text-sm sm:max-w-xs">
          <span className="mb-1 block text-muted">Search</span>
          <input
            type="search"
            className={fieldClass}
            placeholder="Company or email"
            value={search}
            onChange={e => filter(setSearch)(e.target.value)}
          />
        </label>
        {select('Plan', plan, PLANS, filter(setPlan))}
        {select('Status', status, STATUSES, filter(setStatus))}
      </div>

      <div
        aria-busy={pending}
        className={`mt-4 ${pending && shown ? 'opacity-50' : ''}`}
      >
        {!shown ? (
          <div className="space-y-2">
            <p className="sr-only" role="status">
              Loading customers
            </p>
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-11" />
            ))}
          </div>
        ) : shown === 'error' ? (
          <ErrorState onRetry={() => setScenario('sample')} />
        ) : customers.length === 0 ? (
          <EmptyState title="No customers yet">
            Use “Add customer” to create your first one.
          </EmptyState>
        ) : matches.length === 0 ? (
          <EmptyState title="No customers match these filters">
            <button
              type="button"
              className={`mt-3 ${buttonClass}`}
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </EmptyState>
        ) : (
          <>
            <div className="card rise overflow-x-auto rounded-xl border border-border bg-surface">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Customers</caption>
                <thead className="border-b border-border">
                  <tr>
                    {COLUMNS.map(({ key, label, className }) => (
                      <th
                        key={key}
                        scope="col"
                        className={`px-4 py-3 font-medium ${className}`}
                        aria-sort={
                          sort.key === key
                            ? sort.ascending
                              ? 'ascending'
                              : 'descending'
                            : undefined
                        }
                      >
                        {key === 'status' ? (
                          label
                        ) : (
                          <button
                            type="button"
                            className="font-medium hover:text-accent"
                            onClick={() => {
                              setSort({
                                key,
                                ascending:
                                  sort.key === key ? !sort.ascending : true,
                              });
                              setPage(0);
                            }}
                          >
                            {label}
                            <span aria-hidden="true">
                              {sort.key === key
                                ? sort.ascending
                                  ? ' ↑'
                                  : ' ↓'
                                : ' ↕'}
                            </span>
                          </button>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(c => (
                    <tr
                      key={c.id}
                      className="border-b border-border transition-colors last:border-0 hover:bg-accent/5"
                    >
                      <th scope="row" className="px-4 py-3 font-normal">
                        <div className="flex items-center gap-3">
                          <Avatar name={c.company} />
                          <button
                            type="button"
                            className="text-left font-medium text-accent hover:underline"
                            onClick={() => setSelected(c.id)}
                          >
                            {c.company}
                          </button>
                        </div>
                      </th>
                      <td className={`px-4 py-3 ${COLUMNS[1].className}`}>
                        {c.plan}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_MARK[c.status].className}`}
                        >
                          <span aria-hidden="true">
                            {STATUS_MARK[c.status].icon}
                          </span>
                          {c.status}
                        </span>
                      </td>
                      <td
                        className={`px-4 py-3 tabular-nums ${COLUMNS[3].className}`}
                      >
                        {money(PLAN_PRICE[c.plan])}
                      </td>
                      <td className={`px-4 py-3 ${COLUMNS[4].className}`}>
                        {monthLabel(c.joined)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <p className="text-muted" aria-live="polite">
                {current * PAGE_SIZE + 1}–{current * PAGE_SIZE + rows.length} of{' '}
                {matches.length}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={buttonClass}
                  disabled={current === 0}
                  onClick={() => setPage(current - 1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className={buttonClass}
                  disabled={current >= pages - 1}
                  onClick={() => setPage(current + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {detail && (
        <CustomerDetail customer={detail} onClose={() => setSelected(null)} />
      )}
      {adding && (
        <AddCustomer
          onClose={() => setAdding(false)}
          onAdded={company => {
            setAdding(false);
            clearFilters();
            setSort({ key: 'joined', ascending: false });
            setNotice(`${company} was added.`);
          }}
        />
      )}
    </>
  );
}
