import Link from 'next/link';

export interface CaseStudySection {
  title: string;
  body?: string;
  items?: string[];
}

export function CaseStudy({
  title,
  demoHref,
  sections,
}: {
  title: string;
  demoHref: string;
  sections: CaseStudySection[];
}) {
  return (
    <article className="max-w-2xl py-16">
      <p className="text-sm text-accent">Concept project, not client work</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{title}</h1>
      <Link
        href={demoHref}
        className="mt-6 inline-block rounded-md bg-foreground px-5 py-3 font-medium text-background hover:opacity-85"
      >
        Open the live demo
      </Link>
      {sections.map(section => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.body && <p className="mt-2 text-muted">{section.body}</p>}
          {section.items && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {section.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
