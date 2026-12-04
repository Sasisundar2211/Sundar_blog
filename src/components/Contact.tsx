import { LeadForm } from './LeadForm';

/** The one contact block, shared by / and /work. */
export function ContactCard() {
  return (
    <div id="contact" className="max-w-2xl rounded-xl border border-rule p-5 sm:p-6">
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
        Hiring for AI / SWE roles, or need a custom website built?
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        Open to internships and full-time roles at funded startups and major tech companies, plus
        select freelance website builds.
      </p>
      <div className="mt-5">
        <LeadForm />
      </div>
    </div>
  );
}
