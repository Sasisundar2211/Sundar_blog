import { intents, parseLead } from '@/lib/lead';
import { site } from '@/lib/site';

/**
 * Emails each contact-form message to the site owner through Resend. Nothing is stored.
 * Needs RESEND_API_KEY on Vercel. LEAD_TO overrides the destination address.
 * Without a key the route answers 503 so the form can offer a direct email link.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });
  if (parsed.spam) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: 'not_configured' }, { status: 503 });

  const { lead } = parsed;
  // Empty fields are left out rather than printed as placeholders.
  const rows: [string, string][] = [
    ['Topic', intents[lead.intent]],
    ['Name', lead.name],
    ['Email', lead.email],
    ['Page', lead.page],
  ];
  const text = `${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')}\n\n${lead.message}`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Site contact <onboarding@resend.dev>',
      to: [process.env.LEAD_TO || site.email],
      subject: `New message: ${intents[lead.intent]}`,
      text,
      reply_to: lead.email,
    }),
  }).catch(() => null);

  if (!res?.ok) return Response.json({ error: 'send_failed' }, { status: 502 });
  return Response.json({ ok: true });
}
