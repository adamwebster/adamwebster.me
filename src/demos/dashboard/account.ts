'use client';

import { useMemo, useState } from 'react';
import { Brand, BrandId, BRANDS } from './brands';

/** The workspace's own settings, team and plan. Held in the browser only. */

export const ROLES = ['Owner', 'Admin', 'Viewer'] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_SUMMARY: Record<Role, string> = {
  Owner: 'Everything, including the plan and the team',
  Admin: 'Manage customers and billing',
  Viewer: 'Read only',
};

export interface Member {
  id: number;
  name: string;
  email: string;
  role: Role;
  /** Invited, but has not joined yet. */
  pending?: boolean;
}

export const ACCOUNT_PLANS = [
  { name: 'Solo', price: 0, seats: 3 },
  { name: 'Growth', price: 49, seats: 10 },
  { name: 'Scale', price: 149, seats: 25 },
] as const;
export type AccountPlan = (typeof ACCOUNT_PLANS)[number]['name'];

export const accountPlan = (name: AccountPlan) =>
  ACCOUNT_PLANS.find(plan => plan.name === name)!;

export interface Settings {
  workspace: string;
  billingEmail: string;
  notifyFailed: boolean;
  notifySignups: boolean;
  notifyWeekly: boolean;
}

const SETTINGS: Settings = {
  workspace: 'Northwind Studio',
  billingEmail: 'accounts@northwind.example.com',
  notifyFailed: true,
  notifySignups: false,
  notifyWeekly: true,
};

const TEAM: Member[] = [
  {
    id: 1,
    name: 'Robin Sample',
    email: 'robin@northwind.example.com',
    role: 'Owner',
  },
  {
    id: 2,
    name: 'Jordan Example',
    email: 'jordan@northwind.example.com',
    role: 'Admin',
  },
  {
    id: 3,
    name: 'Casey Placeholder',
    email: 'casey@northwind.example.com',
    role: 'Viewer',
  },
  {
    id: 4,
    name: 'Morgan Demo',
    email: 'morgan@northwind.example.com',
    role: 'Viewer',
    pending: true,
  },
];

export interface AccountStore {
  /** The white-label brand being worn. */
  brand: Brand;
  setBrand: (id: BrandId) => void;
  /** The name shown: the brand's own, unless another has been typed. */
  productName: string;
  customName: string;
  setCustomName: (name: string) => void;
  settings: Settings;
  saveSettings: (settings: Settings) => void;
  plan: AccountPlan;
  setPlan: (plan: AccountPlan) => void;
  team: Member[];
  invite: (email: string, role: Role) => void;
  setRole: (id: number, role: Role) => void;
  removeMember: (id: number) => void;
  /** Invoices paid during the visit. */
  paidInvoices: ReadonlySet<string>;
  payInvoice: (id: string) => void;
}

export function useAccount(): AccountStore {
  const [settings, saveSettings] = useState(SETTINGS);
  const [plan, setPlan] = useState<AccountPlan>('Growth');
  const [team, setTeam] = useState(TEAM);
  const [brandId, setBrand] = useState<BrandId>('acme');
  const [customName, setCustomName] = useState('');
  const [paidInvoices, setPaid] = useState<ReadonlySet<string>>(new Set());

  return useMemo(() => {
    const brand = BRANDS.find(b => b.id === brandId)!;
    return {
      brand,
      setBrand,
      productName: customName.trim() || brand.name,
      customName,
      setCustomName,
      settings,
      saveSettings,
      plan,
      setPlan,
      team,
      invite: (email, role) =>
        setTeam(list => [
          ...list,
          {
            id: Math.max(0, ...list.map(m => m.id)) + 1,
            // Until they join, only the address is known.
            name: email.split('@')[0],
            email,
            role,
            pending: true,
          },
        ]),
      setRole: (id, role) =>
        setTeam(list => list.map(m => (m.id === id ? { ...m, role } : m))),
      removeMember: id => setTeam(list => list.filter(m => m.id !== id)),
      paidInvoices,
      payInvoice: id => setPaid(paid => new Set(paid).add(id)),
    };
  }, [settings, plan, team, paidInvoices, brandId, customName]);
}
