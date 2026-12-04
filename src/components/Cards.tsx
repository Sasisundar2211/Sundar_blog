import Link from 'next/link';
import type { Doc } from '@/lib/format';
import { formatDate, slugify } from '@/lib/format';
import type { Project } from '@/lib/projects';
import { ExternalIcon, ForwardIcon } from './Icons';

export function Tag({ name, kind = 'posts' }: { name: string; kind?: 'posts' | 'notes' }) {
  return (
    <Link
      href={`/${kind === 'posts' ? 'writing' : 'notes'}/tag/${slugify(name)}`}
      className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-ink"
    >
      {name}
    </Link>
  );
}

export function CategoryBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
      {name}
    </span>
  );
}

export function Meta({ doc }: { doc: Doc }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint">
      {doc.kind === 'posts' && <CategoryBadge name={doc.frontmatter.category} />}
      <time dateTime={doc.frontmatter.date}>{formatDate(doc.frontmatter.date)}</time>
      <span aria-hidden>·</span>
      <span>{doc.readingMinutes} min read</span>
    </div>
  );
}

export function ArticleCard({ doc, featured = false }: { doc: Doc; featured?: boolean }) {
  const base = doc.kind === 'posts' ? '/writing' : '/notes';
  return (
    <article className="group border-b border-rule py-7 first:pt-0">
      <Meta doc={doc} />
      <h3
        className={`mt-2 font-display font-semibold tracking-[-0.01em] ${
          featured ? 'text-2xl leading-[1.2] sm:text-[1.75rem]' : 'text-xl leading-snug'
        }`}
      >
        <Link href={`${base}/${doc.slug}`} className="text-ink group-hover:text-accent">
          {doc.frontmatter.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-reading text-[.95rem] leading-relaxed text-muted">
        {doc.frontmatter.deck ?? doc.frontmatter.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {doc.frontmatter.tags.slice(0, 4).map((t) => (
          <Tag key={t} name={t} kind={doc.kind} />
        ))}
      </div>
    </article>
  );
}

export function ArticleRow({ doc }: { doc: Doc }) {
  const base = doc.kind === 'posts' ? '/writing' : '/notes';
  return (
    <li>
      <Link
        href={`${base}/${doc.slug}`}
        className="group grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
      >
        <time dateTime={doc.frontmatter.date} className="text-sm text-faint">
          {formatDate(doc.frontmatter.date)}
        </time>
        <span className="font-medium text-ink group-hover:text-accent">{doc.frontmatter.title}</span>
      </Link>
    </li>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">{project.name}</h3>
        <span className={`text-sm ${project.client ? 'text-accent' : 'text-faint'}`}>{project.badge}</span>
      </div>
      <p className="mt-2 max-w-3xl text-[.95rem] leading-relaxed text-muted">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
          >
            {l.label} <ExternalIcon />
          </a>
        ))}
      </div>
    </li>
  );
}

export function SectionHeading({
  title, href, hrefLabel,
}: { title: string; href?: string; hrefLabel?: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-4">
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">
          {hrefLabel ?? 'All'} <ForwardIcon />
        </Link>
      )}
    </div>
  );
}

/** The site's "->" list: causality and pipelines, one arrow per line. */
export function ArrowList({ items, className = '' }: { items: React.ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-1 leading-relaxed">
          <span className="pt-[.2em] text-accent"><ForwardIcon /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
