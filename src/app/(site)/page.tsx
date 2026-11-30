import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { SectionHeading } from '@/components/SectionHeading';
import { buttonStyles, Card } from '@/design-system';
import { Project, projects } from '@/lib/projects';
import { principles, Service, services, site } from '@/lib/site';

function ProofLink({ proof }: { proof: Service['proof'] }) {
  return (
    <Link
      href={proof.href}
      className="mt-auto pt-6 font-semibold underline underline-offset-4"
    >
      {proof.label} <span aria-hidden="true">→</span>
    </Link>
  );
}

function Includes({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map(item => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const { title, category, summary, tools, image, href } = project;
  return (
    <Card as="li" flush className="lift group relative flex flex-col">
      <div className="overflow-hidden rounded-t-(--card-radius) border-b border-border">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex grow flex-col p-6">
        <p className="text-sm text-accent">{category}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">
          {/* The link covers the whole card. */}
          <Link href={href!} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="mt-2 grow text-muted">{summary}</p>
        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
          {tools.map(tool => (
            <li
              key={tool}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export default function HomePage() {
  const [lead, ...rest] = services;

  return (
    <>
      <section className="hero relative isolate py-20 text-center md:py-28">
        <p className="enter eyebrow">
          {site.name} · {site.role}
        </p>
        <h1 className="enter mx-auto mt-5 max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          I build <span className="text-accent">components</span>, and the
          systems that hold them together.
        </h1>
        <p className="enter mx-auto mt-6 max-w-xl text-lg text-muted">
          Accessible React interfaces, themed with tokens and documented so
          other people can use them.
        </p>
        <div className="enter mt-9 flex flex-wrap justify-center gap-3">
          <a href="#services" className={buttonStyles()}>
            What I offer
          </a>
          <Link
            href="/work/"
            className={buttonStyles({ variant: 'secondary' })}
          >
            See my work
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="services"
        className="border-t border-border py-20"
      >
        <SectionHeading
          id="services"
          eyebrow="Services"
          title="How I can help"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-5">
          {/* The main service, filled with the accent colour. */}
          <article className="flex flex-col rounded-3xl bg-accent p-8 text-on-accent md:col-span-3 md:row-span-2 md:p-10">
            <h3 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-4 text-lg">{lead.summary}</p>
            <Includes items={lead.includes} />
            {/* Fills the room left beside the two smaller services. */}
            <Logo className="mt-auto hidden h-40 w-40 self-end opacity-20 md:block" />
            <ProofLink proof={lead.proof} />
          </article>
          {rest.map(service => (
            <article
              key={service.title}
              className="flex flex-col rounded-3xl border border-border bg-surface p-8 md:col-span-2"
            >
              <h3 className="text-xl font-bold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-muted">{service.summary}</p>
              <Includes items={service.includes} />
              <ProofLink proof={service.proof} />
            </article>
          ))}
        </div>
        <ul className="mt-16 grid gap-8 md:grid-cols-3">
          {principles.map(principle => (
            <li key={principle.title} className="border-t-2 border-accent pt-4">
              <h3 className="font-semibold">{principle.title}</h3>
              <p className="mt-2 text-muted">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="work" className="border-t border-border py-20">
        <SectionHeading id="work" eyebrow="In use" title="Selected work">
          <Link
            href="/work/"
            className="font-medium text-accent underline underline-offset-4"
          >
            All work
          </Link>
        </SectionHeading>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map(project => (
            <FeaturedProject key={project.title} project={project} />
          ))}
        </ul>
      </section>
    </>
  );
}
