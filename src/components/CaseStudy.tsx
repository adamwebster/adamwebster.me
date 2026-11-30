import Image from 'next/image';
import Link from 'next/link';
import { buttonStyles } from '@/design-system';
import { projects } from '@/lib/projects';

export interface CaseStudySection {
  title: string;
  body?: string;
  items?: string[];
}

export function CaseStudy({
  href,
  note,
  action,
  sections,
}: {
  /** This page's address, as listed for the project in `projects`. */
  href: string;
  /** What kind of project it is, so nobody takes it for client work. */
  note: string;
  /** The button that opens the work itself. */
  action: { href: string; label: string };
  sections: CaseStudySection[];
}) {
  const project = projects.find(p => p.href === href)!;
  const others = projects.filter(p => p !== project && p.href);
  const { title, summary, tools, image } = project;

  return (
    <article className="py-16 md:py-20">
      <header className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow">{note}</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg text-muted">{summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={action.href} className={buttonStyles()}>
              {action.label}
            </Link>
            <Link
              href="/work/"
              className={buttonStyles({ variant: 'secondary' })}
            >
              All work
            </Link>
          </div>
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          preload
          className="aspect-4/3 w-full rounded-3xl border border-border object-cover"
        />
      </header>

      <ul
        aria-label="Built with"
        className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6"
      >
        {tools.map(tool => (
          <li
            key={tool}
            className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm"
          >
            {tool}
          </li>
        ))}
      </ul>

      {sections.map(section => (
        <section
          key={section.title}
          className="mt-12 grid gap-4 border-t border-border pt-10 md:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          <div className="max-w-prose">
            {section.body && (
              <p className="text-lg text-muted">{section.body}</p>
            )}
            {section.items && (
              <ul className={`space-y-3 ${section.body ? 'mt-4' : ''}`}>
                {section.items.map(item => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <nav
        aria-label="Other work"
        className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
      >
        {others.map(other => (
          <Link
            key={other.title}
            href={other.href!}
            className="rounded-2xl border border-border bg-surface p-6 hover:border-accent"
          >
            <span className="block text-sm text-muted">Next, see</span>
            <span className="mt-1 block text-lg font-semibold">
              {other.title} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
