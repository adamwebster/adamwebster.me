/**
 * Sample data for the dashboard demo. Every company here is invented. The
 * generator is seeded so the server render and the browser always agree.
 */

export const PLANS = ['Starter', 'Team', 'Business'] as const;
export type Plan = (typeof PLANS)[number];

export const PLAN_PRICE: Record<Plan, number> = {
  Starter: 29,
  Team: 99,
  Business: 299,
};

export type Status = 'Active' | 'Trial' | 'Cancelled';
export const STATUSES: Status[] = ['Active', 'Trial', 'Cancelled'];

export interface Customer {
  id: number;
  company: string;
  email: string;
  plan: Plan;
  status: Status;
  /** Month index the customer signed up, 0 = first month of history. */
  joined: number;
  /** Month a trial became paid, when later than the signup month. */
  billedFrom?: number;
  /** Month index the subscription ended, when cancelled. */
  ended?: number;
  /** Set when billing starts during the visit, so nothing is collected yet. */
  awaitingPayment?: boolean;
}

export const MONTH_COUNT = 24;
export const CURRENT_MONTH = MONTH_COUNT - 1;
const FIRST_MONTH = { year: 2024, month: 11 }; // December 2024

export function monthLabel(index: number, style: 'short' | 'long' = 'short') {
  const date = new Date(
    Date.UTC(FIRST_MONTH.year, FIRST_MONTH.month + index, 1),
  );
  return date.toLocaleDateString('en-US', {
    month: style,
    year: style === 'short' ? '2-digit' : 'numeric',
    timeZone: 'UTC',
  });
}

export const money = (value: number) =>
  value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST_WORDS = [
  'Amber', 'Birch', 'Cobalt', 'Drift', 'Ember', 'Fable', 'Granite', 'Harbor',
  'Indigo', 'Juniper', 'Kestrel', 'Lantern', 'Meadow', 'Nimbus', 'Orchard',
  'Pebble', 'Quartz', 'Rowan', 'Saffron', 'Tundra',
]; // prettier-ignore
const SECOND_WORDS = [
  'Analytics', 'Bakery', 'Collective', 'Design', 'Energy', 'Freight',
  'Gardens', 'Health', 'Interiors', 'Labs', 'Logistics', 'Studio', 'Supply',
]; // prettier-ignore

export function createCustomers(): Customer[] {
  const random = mulberry32(2026);
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  const names = new Set<string>();
  const customers: Customer[] = [];

  const add = (joined: number) => {
    let company = '';
    do {
      company = `${pick(FIRST_WORDS)} ${pick(SECOND_WORDS)}`;
    } while (names.has(company));
    names.add(company);

    const roll = random();
    const plan: Plan =
      roll < 0.5 ? 'Starter' : roll < 0.83 ? 'Team' : 'Business';
    const customer: Customer = {
      id: customers.length + 1,
      company,
      email: `billing@${company.toLowerCase().replace(' ', '-')}.example.com`,
      plan,
      status: 'Active',
      joined,
    };

    if (joined >= CURRENT_MONTH - 1 && random() < 0.4) {
      customer.status = 'Trial';
    } else if (joined < CURRENT_MONTH - 1 && random() < 0.2) {
      customer.status = 'Cancelled';
      customer.ended =
        joined + 1 + Math.floor(random() * (CURRENT_MONTH - joined));
    }
    customers.push(customer);
  };

  // An existing book of business, then signups that slowly pick up.
  for (let i = 0; i < 60; i++) add(0);
  for (let month = 1; month <= CURRENT_MONTH; month++) {
    const signups = 3 + Math.floor(month / 5) + Math.floor(random() * 4);
    for (let i = 0; i < signups; i++) add(month);
  }
  return customers;
}

export const billingStart = (c: Customer) => c.billedFrom ?? c.joined;

/** False for trials, including trials cancelled before they were billed. */
export const hasPaid = (c: Customer) =>
  c.status !== 'Trial' && (c.ended === undefined || c.ended > billingStart(c));

export const isPaying = (c: Customer, month: number) =>
  hasPaid(c) &&
  billingStart(c) <= month &&
  (c.ended === undefined || c.ended > month);

export interface MonthPoint {
  month: number;
  mrr: number;
  paying: number;
  newByPlan: Record<Plan, number>;
  cancelled: number;
}

export function monthlySeries(customers: Customer[]): MonthPoint[] {
  return Array.from({ length: MONTH_COUNT }, (_, month) => {
    const paying = customers.filter(c => isPaying(c, month));
    const newByPlan: Record<Plan, number> = {
      Starter: 0,
      Team: 0,
      Business: 0,
    };
    for (const c of customers) {
      // Month 0 holds the customers who predate the history.
      if (month > 0 && hasPaid(c) && billingStart(c) === month) {
        newByPlan[c.plan] += 1;
      }
    }
    return {
      month,
      mrr: paying.reduce((sum, c) => sum + PLAN_PRICE[c.plan], 0),
      paying: paying.length,
      newByPlan,
      cancelled: customers.filter(c => hasPaid(c) && c.ended === month).length,
    };
  });
}

/** This month's recurring revenue, split by plan. */
export function revenueByPlan(customers: Customer[]) {
  return PLANS.map(plan => {
    const paying = customers.filter(
      c => c.plan === plan && isPaying(c, CURRENT_MONTH),
    ).length;
    return { plan, paying, mrr: paying * PLAN_PRICE[plan] };
  });
}

export interface Summary {
  mrr: number;
  paying: number;
  added: number;
  /** Average monthly churn over the period, as a fraction. */
  churn: number;
}

/** Figures for the `length` months ending at `end`. */
export function summarize(
  series: MonthPoint[],
  end: number,
  length: number,
): Summary {
  const months = series.slice(end - length + 1, end + 1);
  const added = months.reduce(
    (sum, m) => sum + PLANS.reduce((n, p) => n + m.newByPlan[p], 0),
    0,
  );
  const churn =
    months.reduce((sum, m) => {
      const startCount = series[m.month - 1]?.paying ?? m.paying;
      return sum + (startCount ? m.cancelled / startCount : 0);
    }, 0) / (months.length || 1);
  return {
    mrr: series[end].mrr,
    paying: series[end].paying,
    added,
    churn,
  };
}
