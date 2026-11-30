import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';
import { buttonStyles } from '@/design-system';
import { education, roles } from '@/lib/experience';
import { showContact, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}, a senior UX/UI engineer in Ontario, Canada, with a background in graphic design.`,
};

/** A date beside its details, stacked on a phone. */
const ROW =
  'grid gap-2 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-8';

export default function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-20">
        <p className="eyebrow">About</p>
        <h1 className="mt-2 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Senior UX/UI engineer with a designer’s eye
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-lg text-muted">
          <p>
            I’m {site.name}, based in Ontario, Canada. I’m currently a Senior
            UX/UI Engineer at Lone Wolf Technologies, and I have been designing
            and building for the web since 2007.
          </p>
          <p>
            I trained in graphic design before moving into front-end work, so I
            care about how an interface looks as much as how it works. At
            Innosphere SDG that meant building accessible React components and
            looking after the UX toolkit behind them.
          </p>
          <p>
            Component libraries and design systems are my focus now. The{' '}
            <Link
              href="/design-system/"
              className="text-accent underline underline-offset-4"
            >
              design system behind this site
            </Link>{' '}
            is one I built from scratch.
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
        aria-labelledby="experience"
        className="border-t border-border py-20"
      >
        <SectionHeading
          id="experience"
          eyebrow="Experience"
          title="Where I’ve worked"
        />
        <ol className="mt-10">
          {roles.map(role => (
            <li key={role.company} className={ROW}>
              <p className="text-sm text-muted md:pt-1">{role.period}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {role.title}
                </h3>
                <p className="text-accent">{role.company}</p>
                {role.points.length > 0 && (
                  <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-muted">
                    {role.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {role.tools && (
                  <ul aria-label="Tools" className="mt-4 flex flex-wrap gap-2">
                    {role.tools.map(tool => (
                      <li
                        key={tool}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="education"
        className="border-t border-border py-20"
      >
        <SectionHeading id="education" eyebrow="Education" title="Training" />
        <ul className="mt-10">
          {education.map(item => (
            <li key={item.award} className={ROW}>
              <p className="text-sm text-muted md:pt-1">{item.period}</p>
              <div>
                <h3 className="font-semibold">{item.award}</h3>
                <p className="text-muted">{item.school}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
