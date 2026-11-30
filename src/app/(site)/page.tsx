import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { Logo } from '@/components/Logo';
import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeading } from '@/components/SectionHeading';
import { buttonStyles } from '@/design-system';
import { projects } from '@/lib/projects';
import { principles, Service, services, showContact, site } from '@/lib/site';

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
          {showContact && (
            <a href="#contact" className={buttonStyles()}>
              Get in touch
            </a>
          )}
          <a
            href="#services"
            className={buttonStyles({
              variant: showContact ? 'secondary' : 'primary',
            })}
          >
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
            <ProjectCard key={project.title} project={project} />
          ))}
        </ul>
      </section>
      {showContact && (
        <section
          aria-labelledby="contact"
          className="grid gap-10 border-t border-border py-20 md:grid-cols-[1fr_1.5fr]"
        >
          <div>
            <SectionHeading id="contact" eyebrow="Contact" title="Let’s talk" />
            <p className="mt-4 text-muted">
              Tell me what you’re building and where you could use a hand.
            </p>
          </div>
          <ContactForm />
        </section>
      )}
    </>
  );
}
