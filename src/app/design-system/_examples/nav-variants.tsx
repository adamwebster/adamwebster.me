'use client';

import { useState } from 'react';
import { Nav } from '@/design-system';

const ITEMS = [
  { href: '#overview', label: 'Overview' },
  { href: '#customers', label: 'Customers' },
  { href: '#settings', label: 'Settings' },
];

export default function NavVariants() {
  const [current, setCurrent] = useState('#overview');

  return (
    // The click handler stands in for a router, so the example stays put.
    <div
      className="space-y-6"
      onClick={event => {
        const link = (event.target as Element).closest('a');
        if (!link) return;
        event.preventDefault();
        setCurrent(link.getAttribute('href')!);
      }}
    >
      {(['plain', 'underline', 'pill'] as const).map(variant => (
        <Nav
          key={variant}
          label={`${variant} example`}
          variant={variant}
          current={current}
          items={ITEMS}
        />
      ))}
    </div>
  );
}
