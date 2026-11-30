import type { Metadata } from 'next';
import '../demos/dashboard/dashboard.css';
import '../demos/restaurant/restaurant.css';
import { DocsShell } from './_docs/DocsShell';

export const metadata: Metadata = {
  title: { default: 'Design system', template: '%s | Design system' },
  description: 'How the shared components work, with their props and tokens.',
  // A working reference, not a page of the portfolio.
  robots: { index: false },
};

export default function DesignSystemLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DocsShell>{children}</DocsShell>;
}
