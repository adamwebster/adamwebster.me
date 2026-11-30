'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav } from '@/design-system';

export default function NavRouter() {
  return (
    <Nav
      label="Documentation example"
      variant="pill"
      vertical
      linkAs={Link}
      current={usePathname()}
      items={[
        { href: '/design-system/', label: 'Introduction', icon: '◆' },
        { href: '/design-system/nav/', label: 'Nav', icon: '◇' },
      ]}
    />
  );
}
