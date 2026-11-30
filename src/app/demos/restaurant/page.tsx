import Image from 'next/image';
import Link from 'next/link';
import { HoursList, TodayHours } from '@/demos/restaurant/Hours';
import { BASE, restaurant } from '@/demos/restaurant/info';
import { Dish, MENU } from '@/demos/restaurant/menu';
import { DietaryMarks } from '@/demos/restaurant/MenuList';
import { containerClass } from '@/demos/restaurant/styles';
import { buttonStyles, Card } from '@/design-system';

const featured = MENU.flatMap(course => course.dishes).filter(
  (dish): dish is Dish & Required<Pick<Dish, 'photo'>> => Boolean(dish.photo),
);

const PRINCIPLES = [
  {
    title: 'A short menu',
    body: 'A handful of dishes, cooked properly, and changed when the market changes.',
  },
  {
    title: 'Bread from our oven',
    body: 'The sourdough is mixed the night before and baked each afternoon.',
  },
  {
    title: 'Room to linger',
    body: 'Your table is yours for the evening. Nobody will hurry you along.',
  },
];

const delay = (seconds: number) =>
  ({ '--delay': `${seconds}s` }) as React.CSSProperties;

export default function RestaurantHome() {
  return (
    <>
      <section className="band relative isolate overflow-hidden">
        <Image
          src="/demos/restaurant/dining-room.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
        />
        {/* Darkens the photograph enough to read the text on top of it. */}
        <div className="absolute inset-0 -z-10 bg-[#1f0b15]/55 md:bg-transparent md:bg-linear-to-r md:from-[#1f0b15]/95 md:via-[#1f0b15]/75 md:to-[#1f0b15]/25" />
        <div className={`${containerClass} py-24 md:py-36`}>
          <div className="max-w-2xl">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm backdrop-blur">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-accent"
              />
              <TodayHours />
            </p>
            <h1
              className="display rise mt-6 text-5xl leading-[1.05] md:text-6xl"
              style={delay(0.1)}
            >
              Seasonal cooking, a short walk from{' '}
              <em className="text-accent">the park</em>
            </h1>
            <p
              className="rise mt-6 max-w-md text-lg text-muted"
              style={delay(0.2)}
            >
              A neighbourhood restaurant in {restaurant.town}. The menu is
              small, changes with the market, and the bread is baked here.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.3)}>
              <Link href={`${BASE}visit/#book`} className={buttonStyles()}>
                Book a table
              </Link>
              <Link
                href={`${BASE}menu/`}
                className={buttonStyles({ variant: 'secondary' })}
              >
                See the menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${containerClass} py-20`}>
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">This season</p>
            <h2 className="display mt-2 text-4xl">From the kitchen</h2>
          </div>
          <Link
            href={`${BASE}menu/`}
            className="font-medium text-accent underline underline-offset-4"
          >
            The whole menu
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map(dish => (
            <li key={dish.name} className="reveal">
              <Card
                flush
                className="hover-lift flex h-full flex-col items-center overflow-hidden pb-8 text-center"
              >
                <Image
                  src={dish.photo.src}
                  alt={dish.photo.alt}
                  width={900}
                  height={675}
                  className="aspect-4/3 w-full object-cover"
                  style={{ objectPosition: dish.photo.position }}
                />
                <h3 className="display mt-6 px-6 text-2xl">{dish.name}</h3>
                <p className="mt-2 grow px-6 text-muted">{dish.description}</p>
                <p className="display mt-5 text-xl text-accent">
                  ${dish.price}
                  <DietaryMarks dish={dish} />
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-surface">
        <ol className={`${containerClass} grid gap-10 py-16 md:grid-cols-3`}>
          {PRINCIPLES.map((item, i) => (
            <li key={item.title} className="reveal border-t border-border pt-6">
              <p
                aria-hidden="true"
                className="display text-4xl italic text-accent"
              >
                {i + 1}
              </p>
              <h2 className="display mt-3 text-2xl">{item.title}</h2>
              <p className="mt-2 text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${containerClass} py-20`}>
        <Card className="band reveal grid gap-10 border-0 p-8 md:grid-cols-2 md:p-12">
          <div className="self-center">
            <p className="eyebrow">Visit</p>
            <h2 className="display mt-2 text-4xl">Come and eat with us</h2>
            <p className="mt-4 text-muted">
              {restaurant.street}, {restaurant.town}
            </p>
            <Link
              href={`${BASE}visit/#book`}
              className={buttonStyles({ className: 'mt-8' })}
            >
              Reserve your table
            </Link>
          </div>
          <HoursList />
        </Card>
      </section>
    </>
  );
}
