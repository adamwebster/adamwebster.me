import Link from 'next/link';
import { PlateArt } from '@/demos/restaurant/art';
import { TodayHours } from '@/demos/restaurant/Hours';
import { BASE, restaurant } from '@/demos/restaurant/info';
import { MENU } from '@/demos/restaurant/menu';
import { DietaryMarks } from '@/demos/restaurant/MenuList';
import { buttonClass, secondaryButtonClass } from '@/demos/restaurant/styles';

const featured = MENU.flatMap(course => course.dishes).filter(d => d.featured);

export default function RestaurantHome() {
  return (
    <>
      <section className="grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] md:py-20">
        <div>
          <p className="font-medium text-accent">
            <TodayHours />
          </p>
          <h1 className="display mt-3 text-4xl leading-tight sm:text-5xl">
            Seasonal cooking, a short walk from the park
          </h1>
          <p className="mt-5 max-w-prose text-lg text-muted">
            A neighbourhood restaurant in {restaurant.town}. The menu is small,
            changes with the market, and the bread is baked here.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`${BASE}visit/#book`} className={buttonClass}>
              Book a table
            </Link>
            <Link href={`${BASE}menu/`} className={secondaryButtonClass}>
              See the menu
            </Link>
          </div>
        </div>
        <PlateArt className="mx-auto w-full max-w-sm" />
      </section>

      <section className="border-t border-border pt-12">
        <h2 className="display text-3xl">From the kitchen</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {featured.map(dish => (
            <li
              key={dish.name}
              className="flex flex-col rounded-lg border border-border bg-surface p-6"
            >
              <h3 className="display text-xl">{dish.name}</h3>
              <p className="mt-2 grow text-muted">{dish.description}</p>
              <p className="mt-4">
                ${dish.price}
                <DietaryMarks dish={dish} />
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
