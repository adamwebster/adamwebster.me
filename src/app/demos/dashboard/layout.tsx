import type { Metadata } from 'next';
import { Shell } from '@/demos/dashboard/Shell';
import './dashboard.css';

export const metadata: Metadata = {
  title: 'Acme Metrics dashboard demo',
  description:
    'A demo subscription dashboard with charts, a customer table and sample data.',
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <Shell>{children}</Shell>;
}
