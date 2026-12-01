/** Invoices and report figures, all worked out from the customer list. */

import {
  billingStart,
  CURRENT_MONTH,
  Customer,
  hasPaid,
  isPaying,
  MONTH_COUNT,
  Plan,
  PLAN_PRICE,
  PLANS,
} from './data';

export const INVOICE_STATUSES = ['Paid', 'Open', 'Failed'] as const;
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export interface Invoice {
  id: string;
  company: string;
  email: string;
  plan: Plan;
  month: number;
  amount: number;
  status: InvoiceStatus;
}

/** Earlier months are settled. A few of this month's are not, for the demo. */
function statusOf(customer: Customer, month: number): InvoiceStatus {
  if (month < CURRENT_MONTH) return 'Paid';
  if (customer.awaitingPayment) return 'Open';
  if (customer.id % 13 === 4) return 'Failed';
  return customer.id % 7 === 2 ? 'Open' : 'Paid';
}

/** One invoice for each month each customer was paying, newest first. */
export function createInvoices(
  customers: Customer[],
  paid: ReadonlySet<string>,
): Invoice[] {
  const invoices: Invoice[] = [];
  for (let month = CURRENT_MONTH; month >= 0; month--) {
    for (const c of customers) {
      if (!isPaying(c, month)) continue;
      const id = `INV-${String(month + 1).padStart(2, '0')}-${String(c.id).padStart(4, '0')}`;
      invoices.push({
        id,
        company: c.company,
        email: c.email,
        plan: c.plan,
        month,
        amount: PLAN_PRICE[c.plan],
        status: paid.has(id) ? 'Paid' : statusOf(c, month),
      });
    }
  }
  return invoices;
}

export const total = (invoices: Invoice[]) =>
  invoices.reduce((sum, invoice) => sum + invoice.amount, 0);

export interface Movement {
  month: number;
  gained: number;
  lost: number;
  mrr: number;
}

const price = (customers: Customer[]) =>
  customers.reduce((sum, c) => sum + PLAN_PRICE[c.plan], 0);

/** How recurring revenue moved in each of the last `length` months. */
export function revenueMovement(
  customers: Customer[],
  length: number,
): Movement[] {
  // The first month of history has nothing to compare with.
  const first = Math.max(1, MONTH_COUNT - length);
  return Array.from({ length: MONTH_COUNT - first }, (_, i) => {
    const month = first + i;
    return {
      month,
      gained: price(
        customers.filter(c => hasPaid(c) && billingStart(c) === month),
      ),
      lost: price(customers.filter(c => hasPaid(c) && c.ended === month)),
      mrr: price(customers.filter(c => isPaying(c, month))),
    };
  });
}

/** Revenue from each plan in each of the given months. */
export const revenueByPlanOver = (customers: Customer[], months: number[]) =>
  PLANS.map(plan => ({
    name: plan,
    values: months.map(month =>
      price(customers.filter(c => c.plan === plan && isPaying(c, month))),
    ),
  }));

export const RETENTION_AFTER = [1, 3, 6, 12] as const;

export interface Cohort {
  label: string;
  size: number;
  /** Share still paying after each period, or null if it is too soon. */
  retained: (number | null)[];
}

const FIRST = { year: 2024, month: 11 };

function quarterOf(month: number) {
  const date = new Date(Date.UTC(FIRST.year, FIRST.month + month, 1));
  const quarter = Math.floor(date.getUTCMonth() / 3) + 1;
  return `Q${quarter} ${date.getUTCFullYear()}`;
}

/** Customers grouped by the quarter they started paying, newest last. */
export function retentionCohorts(customers: Customer[], count = 6): Cohort[] {
  const groups = new Map<string, Customer[]>();
  const starters = customers
    // Those from month 0 predate the history.
    .filter(c => hasPaid(c) && billingStart(c) > 0)
    .sort((a, b) => billingStart(a) - billingStart(b));
  for (const c of starters) {
    const label = quarterOf(billingStart(c));
    groups.set(label, [...(groups.get(label) ?? []), c]);
  }
  return [...groups].slice(-count).map(([label, members]) => ({
    label,
    size: members.length,
    retained: RETENTION_AFTER.map(after => {
      // Only once the whole group has been around that long.
      if (members.some(c => billingStart(c) + after > CURRENT_MONTH)) {
        return null;
      }
      const still = members.filter(c => isPaying(c, billingStart(c) + after));
      return still.length / members.length;
    }),
  }));
}
