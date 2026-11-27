'use client';

import { useState } from 'react';
import { Customer, money, monthLabel, Plan, PLAN_PRICE, PLANS } from './data';
import { Dialog } from './Dialog';
import { useStore } from './store';
import { buttonClass, fieldClass, primaryButtonClass } from './ui';

export function CustomerDetail({
  customer,
  onClose,
}: {
  customer: Customer;
  onClose: () => void;
}) {
  const { cancel, convertTrial } = useStore();
  const [confirming, setConfirming] = useState(false);
  const details = [
    ['Email', customer.email],
    ['Plan', `${customer.plan}, ${money(PLAN_PRICE[customer.plan])} a month`],
    ['Status', customer.status],
    ['Signed up', monthLabel(customer.joined, 'long')],
    ...(customer.ended !== undefined
      ? [['Cancelled', monthLabel(customer.ended, 'long')]]
      : []),
  ];

  return (
    <Dialog title={customer.company} onClose={onClose}>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {details.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="text-muted">{term}</dt>
            <dd className="break-all">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        {confirming ? (
          <>
            <p className="w-full text-sm" role="alert">
              Cancel the subscription for {customer.company}?
            </p>
            <button
              type="button"
              className={buttonClass}
              onClick={() => setConfirming(false)}
            >
              Keep subscription
            </button>
            <button
              type="button"
              className={primaryButtonClass}
              onClick={() => {
                cancel(customer.id);
                setConfirming(false);
              }}
            >
              Yes, cancel it
            </button>
          </>
        ) : customer.status === 'Cancelled' ? (
          <button type="button" className={buttonClass} onClick={onClose}>
            Done
          </button>
        ) : (
          <>
            <button
              type="button"
              className={buttonClass}
              onClick={() => setConfirming(true)}
            >
              Cancel subscription
            </button>
            {customer.status === 'Trial' && (
              <button
                type="button"
                className={primaryButtonClass}
                onClick={() => convertTrial(customer.id)}
              >
                Convert to paid
              </button>
            )}
          </>
        )}
      </div>
    </Dialog>
  );
}

export function AddCustomer({
  onClose,
  onAdded,
}: {
  onClose: () => void;
  onAdded: (company: string) => void;
}) {
  const { addCustomer, customers } = useStore();
  const [errors, setErrors] = useState<{ company?: string; email?: string }>(
    {},
  );

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const company = String(form.get('company')).trim();
    const email = String(form.get('email')).trim();
    const next: typeof errors = {};

    if (!company) next.company = 'Enter a company name.';
    else if (
      customers.some(c => c.company.toLowerCase() === company.toLowerCase())
    )
      next.company = 'A customer with this name already exists.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = 'Enter an email address, like name@example.com.';

    setErrors(next);
    if (next.company || next.email) {
      const first = next.company ? 'company' : 'email';
      event.currentTarget.querySelector<HTMLInputElement>(
        `[name="${first}"]`,
      )?.focus(); // prettier-ignore
      return;
    }
    addCustomer({
      company,
      email,
      plan: form.get('plan') as Plan,
      status: form.get('trial') ? 'Trial' : 'Active',
    });
    onAdded(company);
  };

  const field = (name: 'company' | 'email', label: string) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input
        name={name}
        type="text"
        inputMode={name === 'email' ? 'email' : undefined}
        autoComplete="off"
        data-autofocus={name === 'company' || undefined}
        className={fieldClass}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <span id={`${name}-error`} className="mt-1 block text-critical">
          {errors[name]}
        </span>
      )}
    </label>
  );

  return (
    <Dialog title="Add customer" onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        {field('company', 'Company name')}
        {field('email', 'Billing email')}
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Plan</span>
          <select name="plan" className={fieldClass} defaultValue="Team">
            {PLANS.map(plan => (
              <option key={plan} value={plan}>
                {plan} ({money(PLAN_PRICE[plan])} a month)
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="trial" />
          Start with a free trial
        </label>
        <p className="text-sm text-muted">
          Demo only: nothing you type is sent or saved.
        </p>
        <div className="flex justify-end gap-3">
          <button type="button" className={buttonClass} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={primaryButtonClass}>
            Add customer
          </button>
        </div>
      </form>
    </Dialog>
  );
}
