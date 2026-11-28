import type { Metadata } from 'next';
import { MapArt } from '@/demos/restaurant/art';
import { BookingForm } from '@/demos/restaurant/BookingForm';
import { HoursList } from '@/demos/restaurant/Hours';
import { restaurant } from '@/demos/restaurant/info';

export const metadata: Metadata = { title: 'Visit and book' };

export default function RestaurantVisit() {
  return (
    <div className="py-12">
      <h1 className="display text-4xl">Visit and book</h1>
      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <section id="book" aria-labelledby="book-title">
          <h2 id="book-title" className="display mb-4 text-2xl">
            Book a table
          </h2>
          <BookingForm />
        </section>
        <div className="space-y-10">
          <section>
            <h2 className="display mb-2 text-2xl">Opening hours</h2>
            <HoursList />
          </section>
          <section>
            <h2 className="display mb-3 text-2xl">Find us</h2>
            <MapArt className="w-full rounded-lg border border-border" />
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
    </div>
  );
}
