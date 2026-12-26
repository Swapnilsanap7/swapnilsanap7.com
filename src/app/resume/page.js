import Link from 'next/link';
import StaticPageLayout, { ExperienceEntryCard } from '../../components/features/StaticPageLayout';
import ResumeDownloadLink from '../../components/ui/ResumeDownloadLink';
import { EXPERIENCE_DATA } from '../../lib/constants';
import {
  SITE_URL,
  generateBreadcrumbSchema,
  generateProfilePageSchema,
} from '../../lib/utils/seo';

const TITLE = 'Swapnil Sanap Resume';
const DESCRIPTION =
  'Resume of Swapnil Sanap: full-stack software engineer with experience in Python, machine learning, React, Node.js, and Next.js. MS in Computer Science, University of Illinois Springfield.';

export const metadata = {
  title: 'Resume',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/resume` },
  openGraph: {
    type: 'profile',
    url: `${SITE_URL}/resume`,
    siteName: 'Swapnil Sanap Portfolio',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1731, height: 909, alt: 'Swapnil Sanap resume' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@swapnilsanap7',
    creator: '@swapnilsanap7',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.png'],
  },
};

const ALL_RESUME_SECTIONS = ['list', 'grid', 'impact', 'cards', 'text_box', 'text_box_alt'];

export default function ResumePage() {
  const structuredData = [
    generateProfilePageSchema({ path: '/resume', name: TITLE, description: DESCRIPTION }),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Resume', path: '/resume' },
    ]),
  ];

  return (
    <StaticPageLayout
      eyebrow="Curriculum Vitae"
      title="Swapnil Sanap — Resume"
      breadcrumb="Resume"
      maxWidth="max-w-5xl"
      structuredData={structuredData}
      intro="Full-stack software engineer in Pune, India. Experienced with Python microservices, machine-learning and LLM integrations, React, Next.js, and Node.js."
    >
      <section aria-label="Contact and resume download">
        <div className="bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 rounded-2xl p-5 sm:p-6 shadow-lg print:shadow-none print:border-gray-300">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-(--dark)/80 dark:text-white/80 break-all sm:break-normal">
              <span className="font-medium text-(--dark) dark:text-white">Pune, India</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <a
                href="mailto:hello@swapnilsanap7.com" data-track-event="email_click" data-track-location="resume_page"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                hello@swapnilsanap7.com
              </a>
              <span aria-hidden="true" className="opacity-40">·</span>
              <a
                href="https://www.linkedin.com/in/swapnilsanap7/" data-track-event="linkedin_click" data-track-location="resume_page"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="opacity-40">·</span>
              <a
                href="https://github.com/Swapnilsanap7" data-track-event="github_click" data-track-location="resume_page"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                GitHub
              </a>
            </div>

            <div className="shrink-0 print:hidden">
              <ResumeDownloadLink
                location="resume_page"
                className="sm:w-auto min-h-11 px-5 py-2.5 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-blue-500/25"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-6">
        {EXPERIENCE_DATA.map((item) => (
          <section key={item.id} aria-labelledby={`r-${item.id}`}>
            <ExperienceEntryCard
              item={item}
              sectionTypes={ALL_RESUME_SECTIONS}
              headingAs="h2"
              headingId={`r-${item.id}`}
              className="p-5 sm:p-7 print:shadow-none print:border-gray-300 print:break-inside-avoid"
            />
          </section>
        ))}
      </div>

      <section aria-label="Related links" className="print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/20 dark:bg-gray-800/30 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 p-5 sm:p-6">
          <p className="text-sm sm:text-base text-(--dark)/80 dark:text-white/80">
            Want to see these technologies in action?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects" data-track-event="navigation_click" data-track-location="resume_page" data-track-destination="/projects"
              className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-semibold text-(--dark) dark:text-white transition-colors"
            >
              Browse Projects
            </Link>
            <Link
              href="/about" data-track-event="navigation_click" data-track-location="resume_page" data-track-destination="/about"
              className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-semibold text-(--dark) dark:text-white transition-colors"
            >
              About Me
            </Link>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
