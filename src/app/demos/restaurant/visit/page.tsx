import type { Metadata } from 'next';
import { MapArt } from '@/demos/restaurant/art';
import { BookingForm } from '@/demos/restaurant/BookingForm';
import { HoursList } from '@/demos/restaurant/Hours';
import { restaurant } from '@/demos/restaurant/info';
import { PageBanner } from '@/demos/restaurant/PageBanner';
import { containerClass } from '@/demos/restaurant/styles';
import { Card } from '@/design-system';

export const metadata: Metadata = { title: 'Visit and book' };

export default function RestaurantVisit() {
  return (
    <>
      <PageBanner
        eyebrow="Tuesday to Sunday"
        title="Visit and book"
        position="center 35%"
      />
      <div
        className={`${containerClass} grid items-start gap-12 py-16 md:grid-cols-2`}
      >
        <Card
          as="section"
          id="book"
          aria-labelledby="book-title"
          className="scroll-mt-28 sm:p-8"
        >
          <h2 id="book-title" className="display mb-4 text-3xl">
            Book a table
          </h2>
          <BookingForm />
        </Card>
        <div className="space-y-10">
          <section>
            <h2 className="display mb-2 text-2xl">Opening hours</h2>
            <HoursList />
          </section>
          <section>
            <h2 className="display mb-3 text-2xl">Find us</h2>
            <MapArt className="lift w-full rounded-2xl border border-border" />
            <address className="mt-3 not-italic">
              {restaurant.street}, {restaurant.town}
              <br />
              <a href={restaurant.phoneHref} className="text-accent underline">
                {restaurant.phone}
              </a>
            </address>
          </section>
        </div>
      </div>
    </>
  );
}
