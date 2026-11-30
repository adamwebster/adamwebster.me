import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';
import { buttonStyles } from '@/design-system';
import { principles, showContact, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}, a front-end developer who builds accessible React components and design systems.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-20">
        <p className="eyebrow">About</p>
        <h1 className="mt-2 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Front-end developer building components that last
        </h1>
        <div className="mt-6 max-w-xl space-y-4 text-lg text-muted">
          <p>
            I’m {site.name}, a front-end developer working on React component
            libraries and token-based design systems. I have been building
            websites since the age of 13.
          </p>
          <p>
            My priority is interfaces that teams can depend on: usable from the
            keyboard, consistent through shared design tokens, and documented so
            that others can use and maintain them. The{' '}
            <Link
              href="/design-system/"
              className="text-accent underline underline-offset-4"
            >
              design system behind this site
            </Link>
            , built from scratch, shows that approach in practice.
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          {showContact && (
            <Link href="/#contact" className={buttonStyles()}>
              Get in touch
            </Link>
          )}
          <Link
            href="/work/"
            className={buttonStyles({
              variant: showContact ? 'secondary' : 'primary',
            })}
          >
            See my work
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="how-i-work"
        className="border-t border-border py-20"
      >
        <SectionHeading id="how-i-work" eyebrow="Approach" title="How I work" />
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {principles.map(principle => (
            <li key={principle.title} className="border-t-2 border-accent pt-4">
              <h3 className="font-semibold">{principle.title}</h3>
              <p className="mt-2 text-muted">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
