import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Sasi Sundar about AI and SWE roles or a custom website build.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      <div className="max-w-reading py-14">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Contact</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
          Two things get a fast reply: an internship or full-time AI / SWE role, or a custom website
          or web portal you want built. Use the{' '}
          <a href="/work#contact" className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent">contact form</a>
          {' '}or email me directly. I reply within 24 hours.
        </p>

        <dl className="mt-10 space-y-5">
          <div className="grid gap-1 border-b border-rule pb-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-wider text-faint">Email</dt>
            <dd><a href={`mailto:${site.email}`} className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent">{site.email}</a></dd>
          </div>
          <div className="grid gap-1 border-b border-rule pb-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-wider text-faint">GitHub</dt>
            <dd><a href={site.github} target="_blank" rel="noreferrer" className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent">Sasisundar2211</a></dd>
          </div>
          <div className="grid gap-1 border-b border-rule pb-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-wider text-faint">LinkedIn</dt>
            <dd><a href={site.linkedin} target="_blank" rel="noreferrer" className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent">sasi-sundar</a></dd>
          </div>
          <div className="grid gap-1 border-b border-rule pb-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-wider text-faint">X</dt>
            <dd><a href={site.x} target="_blank" rel="noreferrer" className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent">@sasisundardev</a></dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-wider text-faint">Based in</dt>
            <dd className="text-muted">{site.location}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
