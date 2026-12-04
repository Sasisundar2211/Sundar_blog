import type { Metadata } from 'next';
import { ArrowList } from '@/components/Cards';

export const metadata: Metadata = {
  title: 'Now',
  description:
    'What Sasi Sundar is working on in December 2026: custom client websites, multi-agent systems with LangGraph, and AI and SWE interviews.',
  alternates: { canonical: '/now' },
};

const updated = '4 December 2026';

export default function Now() {
  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      <div className="max-w-reading py-16">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
          Now (Updated December 2026)
        </h1>
        <p className="mt-3 text-sm text-faint">Last updated {updated}</p>

        <p className="mt-10 text-[1.0625rem] leading-relaxed text-ink/90">
          Three priorities run my schedule right now:
        </p>
        <ArrowList
          className="mt-5 text-[1.0625rem] text-ink/90"
          items={[
            <>
              <strong className="font-semibold text-ink">Building client websites:</strong> Custom
              websites and web portals for freelance clients, starting with{' '}
              <a href="https://financepsuguide.com" target="_blank" rel="noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                financepsuguide.com
              </a>
              .
            </>,
            <>
              <strong className="font-semibold text-ink">Studying multi-agent systems:</strong>{' '}
              LangGraph state graphs, agent memory, and Human-in-the-Loop interrupts, documented in my
              memory-enabled conversation agent.
            </>,
            <>
              <strong className="font-semibold text-ink">Interviewing for AI and SWE roles:</strong>{' '}
              Internships and full-time roles at funded startups and major tech companies, open to
              global remote work and relocation.
            </>,
          ]}
        />
      </div>
    </div>
  );
}
