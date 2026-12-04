import type { Metadata } from 'next';
import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/Cards';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Finance PSU Guide (live client website), a memory-enabled LangGraph conversation agent, and Vouqis Verify, with live sites and public source code.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsIndex() {
  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      <header className="border-b border-rule py-14">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Projects</h1>
        <p className="mt-4 max-w-reading text-[1.0625rem] leading-relaxed text-muted">
          One live client website and two open-source builds. Every card links to a live site or
          public source code.
        </p>
      </header>
      <ul className="divide-y divide-rule py-2">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </ul>
    </div>
  );
}
