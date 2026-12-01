import type { Metadata } from 'next';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected front-end and component work.',
};

export default function WorkPage() {
  const [lead, ...rest] = projects;

  return (
    <section className="py-16 md:py-20">
      <p className="eyebrow">Work</p>
      <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
        Things I’ve built
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        A component library, and three demo sites that put it to use.
      </p>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        <ProjectCard project={lead} heading="h2" wide />
        {rest.map(project => (
          <ProjectCard key={project.title} project={project} heading="h2" />
        ))}
      </ul>
    </section>
  );
}
