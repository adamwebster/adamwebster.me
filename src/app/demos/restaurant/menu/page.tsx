import type { Metadata } from 'next';
import { MenuList } from '@/demos/restaurant/MenuList';

export const metadata: Metadata = { title: 'Menu' };

export default function RestaurantMenu() {
  return (
    <div className="mx-auto max-w-2xl py-12">
      <h1 className="display text-4xl">Menu</h1>
      <p className="mt-3 text-muted">
        Please tell us about any allergy before you order.
      </p>
      <MenuList />
    </div>
  );
}
