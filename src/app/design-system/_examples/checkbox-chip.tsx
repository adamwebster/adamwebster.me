'use client';

import { useState } from 'react';
import { Checkbox } from '@/design-system';

export default function CheckboxChip() {
  const [active, setActive] = useState<string[]>(['Vegetarian']);

  return (
    <fieldset className="flex flex-wrap gap-3">
      <legend className="mb-2 text-sm text-muted">Show only</legend>
      {['Vegetarian', 'Gluten-free'].map(filter => (
        <Checkbox
          key={filter}
          appearance="chip"
          label={filter}
          checked={active.includes(filter)}
          onChange={e =>
            setActive(list =>
              e.target.checked
                ? [...list, filter]
                : list.filter(item => item !== filter),
            )
          }
        />
      ))}
    </fieldset>
  );
}
