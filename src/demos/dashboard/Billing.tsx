'use client';

import {
  Button,
  Card,
  Dialog,
  EmptyState,
  Field,
  Input,
  Pagination,
  Select,
  Table,
} from '@/design-system';
import { useState } from 'react';
import { downloadCsv } from './csv';
import { CURRENT_MONTH, money, monthLabel } from './data';
import { Loaded } from './Loaded';
import {
  createInvoices,
  Invoice,
  INVOICE_STATUSES,
  InvoiceStatus,
  total,
} from './reporting';
import { useStore } from './store';
import { Badge } from './ui';

const PAGE_SIZE = 10;
const MONTHS_OFFERED = 12;

const STATUS: Record<
  InvoiceStatus,
  { tone: 'good' | 'accent' | 'critical'; mark: string }
> = {
  Paid: { tone: 'good', mark: '●' },
  Open: { tone: 'accent', mark: '◐' },
  Failed: { tone: 'critical', mark: '!' },
};

const issued = (invoice: Invoice) => `${monthLabel(invoice.month, 'long')}`;

const csvRows = (invoices: Invoice[]) => [
  ['Invoice', 'Company', 'Email', 'Plan', 'Month', 'Amount (USD)', 'Status'],
  ...invoices.map(i => [
    i.id,
    i.company,
    i.email,
    i.plan,
    issued(i),
    i.amount,
    i.status,
  ]),
];

function Figure({ label, invoices }: { label: string; invoices: Invoice[] }) {
  return (
    <Card as="section" className="rise">
      <h2 className="text-sm text-muted">{label}</h2>
      <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
        {money(total(invoices))}
      </p>
      <p className="mt-1 text-xs text-muted">
        {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'}
      </p>
    </Card>
  );
}

function InvoiceDetail({
  invoice,
  onClose,
}: {
  invoice: Invoice;
  onClose: () => void;
}) {
  const { payInvoice } = useStore();
  const [working, setWorking] = useState(false);

  // Stands in for the payment provider taking a moment.
  const pay = () => {
    setWorking(true);
    setTimeout(() => {
      payInvoice(invoice.id);
      setWorking(false);
    }, 700);
  };

  const details = [
    ['Billed to', invoice.company],
    ['Email', invoice.email],
    ['For', `${invoice.plan} plan, ${issued(invoice)}`],
    ['Amount', money(invoice.amount)],
  ];

  return (
    <Dialog title={invoice.id} onClose={onClose}>
      <p role="status">
        <Badge {...STATUS[invoice.status]}>{invoice.status}</Badge>
      </p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {details.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="text-muted">{term}</dt>
            <dd className="break-all">{value}</dd>
          </div>
        ))}
      </dl>
      {invoice.status === 'Failed' && (
        <p className="mt-4 text-sm">
          The card was declined. Retrying will charge it again. In this demo the
          retry succeeds and no payment is made.
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button
          variant="secondary"
          onClick={() => downloadCsv(`${invoice.id}.csv`, csvRows([invoice]))}
        >
          Download CSV
        </Button>
        {invoice.status === 'Paid' ? (
          <Button onClick={onClose}>Done</Button>
        ) : (
          // Not disabled while working, which would drop keyboard focus.
          <Button aria-disabled={working} onClick={working ? undefined : pay}>
            {working
              ? 'Working…'
              : invoice.status === 'Failed'
                ? 'Retry payment'
                : 'Mark as paid'}
          </Button>
        )}
      </div>
    </Dialog>
  );
}

export function Billing() {
  const { customers, paidInvoices } = useStore();
  const [month, setMonth] = useState(String(CURRENT_MONTH));
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const all = createInvoices(customers, paidInvoices);
  const inMonth = all.filter(i => i.month === Number(month));
  const withStatus = (s: InvoiceStatus) => inMonth.filter(i => i.status === s);
  const failed = all.filter(i => i.status === 'Failed');
  const query = search.trim().toLowerCase();
  const matches = inMonth.filter(
    i =>
      (!status || i.status === status) &&
      (!query || `${i.id} ${i.company}`.toLowerCase().includes(query)),
  );
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const rows = matches.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);
  const detail = all.find(i => i.id === selected);

  const filter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPage(0);
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="page-title">Billing</h1>
        <Field label="Month" quiet>
          <Select
            options={Array.from({ length: MONTHS_OFFERED }, (_, i) => ({
              value: String(CURRENT_MONTH - i),
              label: monthLabel(CURRENT_MONTH - i, 'long'),
            }))}
            value={month}
            onChange={filter(setMonth)}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Loaded>
          {all.length === 0 ? (
            <EmptyState title="No invoices yet">
              Invoices appear once a customer starts paying.
            </EmptyState>
          ) : (
            <>
              {failed.length > 0 && (
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-critical bg-critical/10 px-4 py-3 text-sm">
                  <p>
                    <strong>
                      {failed.length}{' '}
                      {failed.length === 1 ? 'payment' : 'payments'} failed
                    </strong>
                    , worth {money(total(failed))}.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setMonth(String(CURRENT_MONTH));
                      setSearch('');
                      filter(setStatus)('Failed');
                    }}
                  >
                    Show failed
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                <Figure label="Billed" invoices={inMonth} />
                <Figure label="Collected" invoices={withStatus('Paid')} />
                <Figure
                  label="Awaiting payment"
                  invoices={withStatus('Open')}
                />
                <Figure label="Failed" invoices={withStatus('Failed')} />
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <Field label="Search" quiet className="grow sm:max-w-xs">
                  <Input
                    type="search"
                    placeholder="Invoice or company"
                    value={search}
                    onChange={e => filter(setSearch)(e.target.value)}
                  />
                </Field>
                <Field label="Status" quiet>
                  <Select
                    options={[
                      { value: '', label: 'All' },
                      ...INVOICE_STATUSES.map(s => ({ value: s, label: s })),
                    ]}
                    value={status}
                    onChange={filter(setStatus)}
                  />
                </Field>
                <Button
                  variant="secondary"
                  className="sm:ml-auto"
                  disabled={!matches.length}
                  onClick={() => downloadCsv('invoices.csv', csvRows(matches))}
                >
                  Export CSV
                </Button>
              </div>

              <div className="mt-4">
                {matches.length === 0 ? (
                  <EmptyState
                    title="No invoices match these filters"
                    action={
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setSearch('');
                          filter(setStatus)('');
                        }}
                      >
                        Clear filters
                      </Button>
                    }
                  />
                ) : (
                  <>
                    <Card flush className="overflow-hidden">
                      <Table caption="Invoices">
                        <thead>
                          <tr>
                            <th scope="col">Company</th>
                            <th scope="col" className="hidden md:table-cell">
                              Invoice
                            </th>
                            <th scope="col" className="hidden sm:table-cell">
                              Plan
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col" className="text-right">
                              Amount
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map(i => (
                            <tr key={i.id}>
                              <th scope="row">
                                <Button
                                  variant="link"
                                  className="text-left font-medium no-underline hover:underline"
                                  aria-label={`${i.company}, invoice ${i.id}`}
                                  onClick={() => setSelected(i.id)}
                                >
                                  {i.company}
                                </Button>
                              </th>
                              <td className="hidden tabular-nums md:table-cell">
                                {i.id}
                              </td>
                              <td className="hidden sm:table-cell">{i.plan}</td>
                              <td>
                                <Badge {...STATUS[i.status]}>{i.status}</Badge>
                              </td>
                              <td className="text-right tabular-nums">
                                {money(i.amount)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Card>
                    <Pagination
                      className="mt-3"
                      page={current}
                      pageSize={PAGE_SIZE}
                      total={matches.length}
                      onChange={setPage}
                    />
                  </>
                )}
              </div>
            </>
          )}
        </Loaded>
      </div>

      {detail && (
        <InvoiceDetail invoice={detail} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
