import type { Metadata } from 'next';
import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { Playground } from '@/components/Playground';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Playground',
  description:
    'Restyle real React components live by changing a few CSS tokens.',
};

export default function PlaygroundPage() {
  return (
    <>
      <section className="py-16">
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          One set of components, any look
        </h1>
        <p className="mb-10 mt-4 max-w-xl text-lg text-muted">
          These are the real components behind this site. Change a few tokens
          and watch them all follow.
        </p>
        <Playground />
      </section>

      <section
        aria-labelledby="components"
        className="border-t border-border py-20"
      >
        <SectionHeading
          id="components"
          eyebrow="Components"
          title="Built from scratch"
        >
          <Link
            href="/design-system/"
            className="font-medium text-accent underline underline-offset-4"
          >
            All components
          </Link>
        </SectionHeading>
        <p className="mb-10 mt-4 max-w-xl text-muted">
          No component library underneath. Go on, try them.
        </p>
        <Gallery />
      </section>
    </>
  );
}
