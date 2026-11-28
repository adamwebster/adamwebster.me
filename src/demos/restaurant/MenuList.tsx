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
      <fieldset className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <legend className="mb-2 text-sm text-muted">
          Show only (V is vegetarian, GF is gluten-free)
        </legend>
        {FILTERS.map(f => (
          <label key={f.key} className="flex items-center gap-2">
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
      <p role="status" className="mt-2 text-sm text-muted">
        {active.length > 0 &&
          `Showing ${count} ${count === 1 ? 'dish' : 'dishes'}`}
      </p>

      {courses.map(course => (
        <section key={course.title} className="mt-10">
          <h2 className="display text-2xl">{course.title}</h2>
          {course.note && (
            <p className="mt-1 text-sm text-muted">{course.note}</p>
          )}
          <ul className="mt-3 divide-y divide-border">
            {course.dishes.map(dish => (
              <li key={dish.name} className="flex justify-between gap-6 py-4">
                <div>
                  <h3 className="font-semibold">
                    {dish.name}
                    <DietaryMarks dish={dish} />
                  </h3>
                  <p className="text-muted">{dish.description}</p>
                </div>
                <p className="tabular-nums">${dish.price}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
