import type { Metadata } from 'next';
import { MenuList } from '@/demos/restaurant/MenuList';

export const metadata: Metadata = { title: 'Menu' };

export default function RestaurantMenu() {
  return (
    <>
      <div className="band px-6 py-16 text-center">
        <p className="eyebrow rise">This season</p>
        <h1 className="display rise mt-2 text-5xl">Menu</h1>
        <p className="rise mt-4 text-muted">
          Please tell us about any allergy before you order.
        </p>
      </div>
      <div className="mx-auto max-w-2xl px-6 pb-20 pt-4">
        <MenuList />
      </div>
    </>
  );
}
