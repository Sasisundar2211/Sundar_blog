/**
 * Contact intake: shared by the browser form and the /api/lead route.
 * Pure and isomorphic. Nothing here touches the network or the filesystem.
 */
export const intents = {
  role: 'Discuss an internship or full-time role (AI / SWE / Applied AI)',
  website: 'Hire me to build a custom website or web portal',
} as const;

export type Intent = keyof typeof intents;

export interface Lead {
  intent: Intent;
  name: string;
  email: string;
  message: string;
  page: string;
}

export type ParseResult =
  | { ok: true; lead: Lead; spam: boolean }
  | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function parseLead(input: unknown): ParseResult {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Invalid request.' };
  const raw = input as Record<string, unknown>;

  const intent = str(raw.intent, 20);
  if (!(intent in intents)) return { ok: false, error: 'Pick what you need.' };

  const email = str(raw.email, 120);
  if (!EMAIL.test(email)) return { ok: false, error: 'Enter a valid email address.' };

  const message = str(raw.message, 2000);
  if (!message) return { ok: false, error: 'Add a short message.' };

  return {
    ok: true,
    // A filled honeypot means a bot: accept it quietly and send nothing.
    spam: str(raw.company, 200) !== '',
    lead: {
      intent: intent as Intent,
      name: str(raw.name, 80),
      email,
      message,
      page: str(raw.page, 200),
    },
  };
}
