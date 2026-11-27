import Image from 'next/image';
import Link from 'next/link';
import { services, site } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <section className="flex flex-col-reverse items-start gap-8 py-20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            {site.role}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Hi, I’m {site.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">{site.tagline}</p>
          <Link
            href="/work/"
            className="mt-8 inline-block rounded-md bg-foreground px-5 py-3 font-medium text-background hover:opacity-85"
          >
            See my work
          </Link>
        </div>
        <Image
          src="/profile.jpg"
          alt={site.name}
          width={192}
          height={192}
          preload
          className="h-32 w-32 rounded-full border border-border sm:h-48 sm:w-48"
        />
      </section>

      <section aria-labelledby="services" className="pb-20">
        <h2 id="services" className="text-2xl font-semibold">
          Services
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map(service => (
            <li
              key={service.title}
              className="rounded-lg border border-border bg-surface p-6"
            >
              <h3 className="font-semibold">{service.title}</h3>
              <p className="mt-2 text-muted">{service.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
