export const site = {
  name: 'Sasi Sundar',
  fullName: 'Bobbili Somanadh Vasudevara Sasi Sundar',
  college: 'PSCMR College of Engineering and Technology',
  url: 'https://sasisundar.vercel.app',
  title: 'Sasi Sundar | Production web platforms and AI systems, built from the command line',
  description:
    "B. S. V. Sasi Sundar: final-year B.Tech AI & ML student ('27, 8.14 CGPA) seeking AI and SWE internships or full-time roles. Freelance builder of custom websites and web portals, including financepsuguide.com.",
  tagline: "B.Tech AI & ML '27 · Visakhapatnam, India",
  email: 'sasisundhar2211@gmail.com',
  github: 'https://github.com/Sasisundar2211',
  linkedin: 'https://www.linkedin.com/in/sasi-sundar',
  x: 'https://x.com/sasisundardev',
  location: 'Visakhapatnam, Andhra Pradesh, India · UTC+5:30',
  /** Shown only when the file exists in public/. */
  resume: '/BSV_Sasi_Sundar_Final_Resume_2026.pdf',
} as const;

export const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/now', label: 'Now' },
] as const;

/** /writing filter order, as the archive maps the posts. */
export const writingCategories = ['Build Notes', 'AI Engineering', 'Founder Notes'] as const;

export const navCta = { href: '/work', label: 'Work with me' } as const;
