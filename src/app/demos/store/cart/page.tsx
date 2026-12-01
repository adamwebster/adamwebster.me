import type { Metadata } from 'next';
import { CartView } from '@/demos/store/CartView';

export const metadata: Metadata = { title: 'Your cart' };

export default function Page() {
  return <CartView />;
}
