'use client';

import { useState } from 'react';
import { Dish, MENU } from './menu';

const FILTERS = [
  { key: 'vegetarian', label: 'Vegetarian', mark: 'V' },
  { key: 'glutenFree', label: 'Gluten-free', mark: 'GF' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function DietaryMarks({ dish }: { dish: Dish }) {
  return (
    <>
      {FILTERS.filter(f => dish[f.key]).map(f => (
        <abbr
          key={f.key}
          title={f.label}
          className="ml-2 rounded border border-border px-1.5 font-sans text-xs font-normal text-muted no-underline"
        >
          {f.mark}
        </abbr>
      ))}
    </>
  );
}

/** The whole menu is in the page; the filters only hide what does not match. */
export function MenuList() {
  const [active, setActive] = useState<FilterKey[]>([]);
  const courses = MENU.map(course => ({
    ...course,
    dishes: course.dishes.filter(dish => active.every(key => dish[key])),
  })).filter(course => course.dishes.length);
  const count = courses.reduce((n, course) => n + course.dishes.length, 0);

  return (
    <>
      <fieldset className="mt-6 flex flex-wrap items-center justify-center gap-3 text-center">
        <legend className="mx-auto mb-3 text-sm text-muted">
          Show only (V is vegetarian, GF is gluten-free)
        </legend>
        {FILTERS.map(f => (
          <label
            key={f.key}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-5 py-2 transition has-checked:border-accent has-checked:text-accent"
          >
            <input
              type="checkbox"
              className="size-4 accent-(--accent)"
              checked={active.includes(f.key)}
              onChange={e =>
                setActive(list =>
                  e.target.checked
                    ? [...list, f.key]
                    : list.filter(key => key !== f.key),
                )
              }
            />
            {f.label}
          </label>
        ))}
      </fieldset>
      <p role="status" className="mt-3 text-center text-sm text-muted">
        {active.length > 0 &&
          `Showing ${count} ${count === 1 ? 'dish' : 'dishes'}`}
      </p>

      {courses.map(course => (
        <section key={course.title} className="mt-12">
          <h2 className="display flex items-center gap-4 text-3xl before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            {course.title}
          </h2>
          {course.note && (
            <p className="mt-1 text-center text-sm text-muted">{course.note}</p>
          )}
          <ul className="mt-6 space-y-6">
            {course.dishes.map(dish => (
              <li key={dish.name}>
                <div className="flex items-baseline gap-3">
                  <h3 className="display text-xl">
                    {dish.name}
                    <DietaryMarks dish={dish} />
                  </h3>
                  <span
                    aria-hidden="true"
                    className="min-w-6 flex-1 border-b-2 border-dotted border-border"
                  />
                  <p className="display text-xl tabular-nums text-accent">
                    ${dish.price}
                  </p>
                </div>
                <p className="mt-1 text-muted">{dish.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
