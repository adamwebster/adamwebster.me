import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/design-system';
import { Project } from '@/lib/projects';

/** A project with its picture. The whole card links to its case study. */
export function ProjectCard({
  project,
  heading: Heading = 'h3',
  wide,
}: {
  project: Project;
  heading?: 'h2' | 'h3';
  /** Picture beside the text, across the full width. */
  wide?: boolean;
}) {
  const { title, category, summary, tools, image, href } = project;
  return (
    <Card
      as="li"
      flush
      className={`lift group relative grid overflow-hidden ${
        wide
          ? 'md:col-span-full md:grid-cols-[1.3fr_1fr]'
          : 'grid-rows-[auto_1fr]'
      }`}
    >
      <div
        className={`overflow-hidden border-border ${
          wide ? 'border-b md:border-b-0 md:border-r' : 'border-b'
        }`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="aspect-4/3 h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div
        className={`flex flex-col p-6 ${wide ? 'justify-center md:p-10' : ''}`}
      >
        <p className="text-sm text-accent">{category}</p>
        <Heading
          className={`mt-1 font-semibold tracking-tight ${
            wide ? 'text-3xl' : 'text-xl'
          }`}
        >
          {href ? (
            // The link covers the whole card.
            <Link href={href} className="after:absolute after:inset-0">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        <p className={`mt-3 text-muted ${wide ? 'text-lg' : 'grow'}`}>
          {summary}
        </p>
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
