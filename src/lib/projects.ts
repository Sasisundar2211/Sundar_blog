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
    badge: 'Live Client Website · Next.js & Supabase',
    client: true,
    description:
      'Solo commercial exam-prep web platform built and launched end-to-end. Engineered an HMAC SHA-256 verified Razorpay webhook pipeline with idempotent PostgreSQL state locks that cut student onboarding from 48 hours manually to 1.8 seconds across 120 test checkout runs, paired with an authenticated HTML5 Canvas view-only PDF reader (pdfjs-dist) stamping dynamic diagonal user watermarks.',
    links: [
      { label: 'Visit Live Site', href: 'https://financepsuguide.com' },
      { label: 'Source Code', href: 'https://github.com/Sasisundar2211/finance_psu_guide' },
    ],
  },
  {
    slug: 'memory-enabled-conversation-agent',
    name: 'Memory-Enabled Conversation Agent',
    badge: 'Open Source · LangGraph & HITL',
    description:
      'LangGraph StateGraph implementation and illustrated technical walkthrough demonstrating two-layer agent memory (InMemorySaver thread checkpoints + InMemoryStore cross-thread JSON namespaces), Pydantic structured triage routing, and Human-in-the-Loop interrupt gates wired to an additive-only memory-manager LLM.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/Sasisundar2211/memory-enabled-conversation-agent' },
    ],
  },
  {
    slug: 'vouqis-verify',
    name: 'Vouqis Verify',
    badge: 'Open Source · Apr 2026 - Jul 2026 · Sunset ($0 Build)',
    description:
      'Python CLI and composite GitHub Action built at $0 infrastructure cost to inspect pull-request diffs on AI paths and validate MCP JSON-RPC 2.0 responses across 87 unit tests in 9 modules. Tested with users over 4 months (~80% critical feedback, zero sustained retention) and sunset to focus on commercial web delivery and applied AI roles.',
    links: [{ label: 'View on GitHub', href: 'https://github.com/Sasisundar2211/VouqisVerify' }],
  },
];
