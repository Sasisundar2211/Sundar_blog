import type { Metadata } from 'next';
import { ArrowList } from '@/components/Cards';
import { Credentials } from '@/components/Credentials';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Bobbili Somanadh Vasudevara Sasi Sundar. Final-year B.Tech AI & ML student at PSCMR College of Engineering and Technology (8.14 CGPA), with internships at BharatVersity, Edunet Foundation and CSC India, and a published IoT security paper.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <div className="mx-auto max-w-wide px-5 sm:px-8">
      <div className="max-w-reading py-16">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">About Me</h1>

        <div className="prose-editorial mt-10">
          <p>
            I am {site.fullName} (born December 9, 2005, age 21).
            <br />
            I am a final-year B.Tech AI &amp; ML student at {site.college} in Visakhapatnam, India.
          </p>
          <p>
            I am looking for AI and software engineering internships or full-time roles, and I build
            custom websites and web portals for freelance clients.
          </p>
          <p>How I work:</p>
        </div>

        <ArrowList
          className="mt-5 text-[1.0625rem] text-ink/90"
          items={[
            'I run git workflows, local servers, and test suites directly from the command line.',
            'I direct Claude Code CLI and Cursor to build full-stack web platforms and AI systems, and I verify every change before it ships.',
          ]}
        />

        <div className="prose-editorial mt-8">
          <p>
            Every day, I study Python, DSA, DevOps, Kubernetes, and multi-agent engineering with
            LangGraph.
          </p>
        </div>

        <div className="mt-14 border-t border-rule pt-10">
          <Credentials />
        </div>
      </div>
    </div>
  );
}
