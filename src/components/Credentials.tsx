import { education, experience, honors } from '@/lib/profile';

const h = 'text-xs font-medium uppercase tracking-wider text-faint';

/** Education, experience and honors. `compact` drops the honors list for the homepage. */
export function Credentials({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-10">
      <section>
        <h3 className={h}>Education</h3>
        <p className="mt-3 font-medium text-ink">{education.degree}</p>
        <p className="text-[.95rem] text-muted">{education.school}</p>
        <p className="text-sm text-faint">{education.detail}</p>
      </section>

      <section>
        <h3 className={h}>Experience</h3>
        <ul className="mt-3 divide-y divide-rule">
          {experience.map((e) => (
            <li key={e.org} className="grid gap-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
              <span>
                <span className="font-medium text-ink">{e.role}</span>
                <span className="text-muted">, {e.org}</span>
              </span>
              <span className="text-sm text-faint sm:text-right">{e.when}</span>
            </li>
          ))}
        </ul>
      </section>

      {!compact && (
        <section>
          <h3 className={h}>Research &amp; Honors</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[.95rem] leading-relaxed text-ink/90 marker:text-faint">
            {honors.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
