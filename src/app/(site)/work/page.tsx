import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/design-system';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected front-end and component work.',
};

export default function WorkPage() {
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">Work</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map(({ title, category, summary, tools, image, href }) => (
          <Card as="li" key={title} flush className="overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="aspect-4/3 w-full object-cover"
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
          </Card>
        ))}
      </ul>
    </section>
  );
}
