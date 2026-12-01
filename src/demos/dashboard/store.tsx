'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccountStore, useAccount } from './account';
import { createCustomers, CURRENT_MONTH, Customer } from './data';

/** Lets a visitor see how each screen behaves when the data is not ideal. */
export type Scenario = 'sample' | 'empty' | 'error';

interface Store extends AccountStore {
  customers: Customer[];
  scenario: Scenario;
  setScenario: (scenario: Scenario) => void;
  addCustomer: (
    customer: Pick<Customer, 'company' | 'email' | 'plan' | 'status'>,
  ) => void;
  convertTrial: (id: number) => void;
  cancel: (id: number) => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [all, setAll] = useState(createCustomers);
  const [scenario, setScenario] = useState<Scenario>('sample');
  const account = useAccount();

  const store = useMemo<Store>(
    () => ({
      ...account,
      customers: scenario === 'empty' ? [] : all,
      scenario,
      setScenario,
      addCustomer: customer => {
        // Adding to an empty workspace starts from that customer alone.
        const base = scenario === 'empty' ? [] : all;
        const id = Math.max(0, ...all.map(c => c.id)) + 1;
        const added = {
          ...customer,
          id,
          joined: CURRENT_MONTH,
          awaitingPayment: customer.status === 'Active',
        };
        setAll([added, ...base]);
        setScenario('sample');
      },
      convertTrial: id =>
        setAll(list =>
          list.map(c =>
            c.id === id
              ? {
                  ...c,
                  status: 'Active',
                  billedFrom: CURRENT_MONTH,
                  awaitingPayment: true,
                }
              : c,
          ),
        ),
      cancel: id =>
        setAll(list =>
          list.map(c =>
            c.id === id
              ? {
                  ...c,
                  status: 'Cancelled',
                  ended: CURRENT_MONTH,
                  // A cancelled trial was never billed.
                  billedFrom:
                    c.status === 'Trial' ? CURRENT_MONTH : c.billedFrom,
                }
              : c,
          ),
        ),
    }),
    [account, all, scenario],
  );

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore needs a StoreProvider');
  return store;
}

/**
 * Stands in for a network request. `shown` is the last request that finished,
 * so a screen can keep its previous result visible while the next one loads.
 */
export function useSimulatedRequest<T extends string>(request: T) {
  const [shown, setShown] = useState<T | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setShown(request), 600);
    return () => clearTimeout(timer);
  }, [request]);
  return { shown, pending: shown !== request };
}
