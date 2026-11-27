import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected front-end and design work.',
};

export default function WorkPage() {
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">Work</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map(({ title, category, summary, tools, image, href }) => (
          <li
            key={title}
            className="overflow-hidden rounded-lg border border-border bg-surface"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="aspect-square w-full object-cover"
            />
            <div className="p-6">
              <p className="text-sm text-accent">{category}</p>
              <h2 className="mt-1 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-muted">{summary}</p>
              <p className="mt-4 text-sm text-muted">{tools.join(', ')}</p>
              {href && (
                <Link
                  href={href}
                  className="mt-4 inline-block font-medium text-accent underline"
                >
                  About the {title.toLowerCase()}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
