import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/about/',
    '/work/',
    '/playground/',
    '/work/design-system/',
    '/work/saas-dashboard/',
    '/work/online-store/',
    '/work/restaurant-website/',
    '/demos/dashboard/',
  ].map(path => ({ url: `${site.url}${path}` }));
}
