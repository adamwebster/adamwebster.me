import type { Metadata } from 'next';
import { MenuList } from '@/demos/restaurant/MenuList';
import { PageBanner } from '@/demos/restaurant/PageBanner';

export const metadata: Metadata = { title: 'Menu' };

export default function RestaurantMenu() {
  return (
    <>
      <PageBanner eyebrow="This season" title="Menu" position="center 75%">
        Please tell us about any allergy before you order.
      </PageBanner>
      <div className="mx-auto max-w-2xl px-6 pb-20 pt-4">
        <MenuList />
      </div>
    </>
  );
}
