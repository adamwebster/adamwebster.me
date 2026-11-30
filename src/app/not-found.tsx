import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="py-24">
        <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 text-muted">That page doesn’t exist or has moved.</p>
        <Link href="/" className="mt-6 inline-block text-accent underline">
          Go to the home page
        </Link>
      </section>
    </SiteShell>
  );
}
