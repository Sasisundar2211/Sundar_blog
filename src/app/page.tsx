import { existsSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { getAll } from '@/lib/content';
import { projects } from '@/lib/projects';
import { ArticleRow, ProjectCard, SectionHeading } from '@/components/Cards';
import { ContactCard } from '@/components/Contact';
import { Credentials } from '@/components/Credentials';
import { ExternalIcon, ForwardIcon } from '@/components/Icons';
import { site } from '@/lib/site';

// Checked at build time, so the button appears on the first deploy after the PDF is added.
const hasResume = existsSync(path.join(process.cwd(), 'public', site.resume));

const primary =
  'inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-paper transition hover:opacity-90 active:scale-[0.98] sm:px-5';
const secondary =
  'inline-flex items-center gap-1.5 rounded-lg border border-rule px-4 py-2.5 text-sm font-medium text-ink transition hover:border-ink/40 active:scale-[0.98] sm:px-5';

export default function Home() {
  const posts = getAll('posts').slice(0, 3);

  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      {/* Hero */}
      <section className="pb-16 pt-8 sm:pb-20 sm:pt-20">
        <p className="text-[12px] text-muted sm:text-[13px]">
          B. S. V. Sasi Sundar · B.Tech AI &amp; ML &rsquo;27 (8.14 CGPA) · Visakhapatnam, India (Open
          to Global Remote &amp; Relocation)
        </p>
        <h1 className="mt-3 max-w-4xl text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:mt-4 sm:text-[2.75rem] sm:tracking-[-0.035em]">
          I build production web platforms and AI systems from the command line.
        </h1>
        <div className="mt-4 max-w-[46rem] space-y-2.5 text-[15px] leading-relaxed text-ink sm:mt-6 sm:space-y-3 sm:text-base">
          <p>
            <strong className="font-semibold">For Engineering &amp; AI Teams:</strong> Final-year AI
            &amp; ML builder seeking internships or full-time roles at well-funded startups and leading
            tech companies (Google, Anthropic, OpenAI, Amazon, and peers). Backed by internships at
            BharatVersity (held at BITS Pilani, Hyderabad Campus), Edunet Foundation (Microsoft &amp; SAP
            TechSaksham via AICTE), and CSC India, plus a published IoT security paper at ICRICT-2024.
          </p>
          <p>
            <strong className="font-semibold">For Clients (Freelance):</strong> I design, build, and
            deploy fast, custom websites and web portals end-to-end (live client delivery:{' '}
            <a href="https://financepsuguide.com" target="_blank" rel="noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
              financepsuguide.com
            </a>
            ).
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
          {hasResume && (
            <a href={site.resume} className={primary}>
              Download Resume (PDF) <ForwardIcon />
            </a>
          )}
          <Link href="/projects" className={hasResume ? secondary : primary}>
            Inspect Projects &amp; Code <ForwardIcon />
          </Link>
        </div>
        <p className="mt-4 text-sm">
          <Link href="/work" className="inline-flex items-center gap-1 text-muted underline decoration-accent/50 underline-offset-4 hover:text-ink hover:decoration-accent">
            Need a website built? Get in touch <ForwardIcon />
          </Link>
        </p>
      </section>

      {/* Work */}
      <section className="border-t border-rule py-14">
        <SectionHeading title="Selected work" href="/projects" hrefLabel="All projects" />
        <ul className="divide-y divide-rule">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </ul>
      </section>

      {/* Credentials */}
      <section className="border-t border-rule py-14">
        <SectionHeading title="Education & experience" href="/about" hrefLabel="Full profile" />
        <div className="mt-6 max-w-3xl">
          <Credentials compact />
        </div>
      </section>

      {/* Writing */}
      <section className="border-t border-rule py-14">
        <SectionHeading title="Latest writing" href="/writing" hrefLabel="All writing" />
        <ul className="divide-y divide-rule">
          {posts.map((d) => <ArticleRow key={d.slug} doc={d} />)}
        </ul>
      </section>

      {/* Contact */}
      <section className="border-t border-rule py-14">
        <ContactCard />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">GitHub <ExternalIcon /></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">LinkedIn <ExternalIcon /></a>
          <a href={site.x} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">X <ExternalIcon /></a>
        </div>
      </section>
    </div>
  );
}
