/**
 * Selected work. Copy comes from the owner's verified profile (December 2026).
 * Every link points at a public repository or a live site.
 */
export interface Project {
  slug: string;
  name: string;
  badge: string;
  description: string;
  links: { label: string; href: string }[];
  /** Live client work renders its badge in the accent colour. */
  client?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'finance-psu-guide',
    name: 'Finance PSU Guide',
    badge: 'Live Client Website · Cloudflare & Neon PostgreSQL',
    client: true,
    description:
      'Solo commercial exam-prep web platform built and launched end-to-end. Engineered an HMAC SHA-256 verified Razorpay webhook pipeline with idempotent event handling, PostgreSQL entitlements, and a server-side watermarked PDF reader.',
    links: [
      { label: 'Visit Live Site', href: 'https://financepsuguide.com' },
      { label: 'Source Code', href: 'https://github.com/Sasisundar2211/finance_psu_guide' },
    ],
  },
  {
    slug: 'memory-enabled-conversation-agent',
    name: 'Memory-Enabled Conversation Agent',
    badge: 'Open Source · Python · Agent Memory Evals',
    description:
      'Cross-modal memory orchestrator in pure Python. Typed memory separates identity, visual preferences, and constraints before prompt composition. Offline eval: 20 scenarios, visual recall 5/5, privacy leaks 0/5, 25 unit tests.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/Sasisundar2211/memory-enabled-conversation-agent' },
    ],
  },
];
