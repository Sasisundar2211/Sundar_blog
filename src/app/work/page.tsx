import type { Metadata } from 'next';
import { ArrowList } from '@/components/Cards';
import { ContactCard } from '@/components/Contact';

export const metadata: Metadata = {
  title: 'Work with me',
  description:
    'Custom websites and web portals, designed, built and deployed end-to-end. Live client delivery: financepsuguide.com.',
  alternates: { canonical: '/work' },
};

export default function Work() {
  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      <div className="max-w-reading py-16">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Work With Me</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          I design, build, and deploy fast, custom websites and web portals end-to-end.
        </p>

        <p className="mt-10 text-[1.0625rem] leading-relaxed text-ink/90">What a build includes:</p>
        <ArrowList
          className="mt-5 text-[1.0625rem] text-ink/90"
          items={[
            <><strong className="font-semibold text-ink">Websites:</strong> Fast, responsive Next.js sites with clean design, SEO metadata, and deployment on Vercel.</>,
            <><strong className="font-semibold text-ink">Web portals:</strong> Logins, Supabase databases, Razorpay payments with verified webhooks, and protected content.</>,
          ]}
        />

        <p className="mt-10 text-[1.0625rem] leading-relaxed text-ink/90">
          Live client delivery:{' '}
          <a
            href="https://financepsuguide.com"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
          >
            financepsuguide.com
          </a>
          , a commercial exam-prep platform I built and launched solo.
        </p>

        <div className="mt-12">
          <ContactCard />
        </div>
      </div>
    </div>
  );
}
