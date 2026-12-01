import type { Metadata } from 'next';
import { Checkout } from '@/demos/store/Checkout';

export const metadata: Metadata = { title: 'Checkout' };

export default function Page() {
  return <Checkout />;
}
