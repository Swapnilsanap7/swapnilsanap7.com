import Image from 'next/image';
import Link from 'next/link';
import StaticPageLayout, { ExperienceEntryCard } from '../../components/features/StaticPageLayout';
import { EXPERIENCE_DATA, PROJECTS_LIST } from '../../lib/constants';
import {
  SITE_URL,
  generateBreadcrumbSchema,
  generateProfilePageSchema,
} from '../../lib/utils/seo';

const TITLE = 'About Swapnil Sanap';
const DESCRIPTION =
  'Swapnil Sanap is a full-stack software engineer at DXC Technology with an MS in Computer Science from the University of Illinois Springfield. Experience, education, and projects.';

export const metadata = {
  title: 'About',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    type: 'profile',
    url: `${SITE_URL}/about`,
    siteName: 'Swapnil Sanap Portfolio',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1731, height: 909, alt: 'Swapnil Sanap - Full Stack Developer' }],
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

export default function AboutPage() {
  const structuredData = [
    generateProfilePageSchema({ path: '/about', name: TITLE, description: DESCRIPTION }),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  ];

  return (
    <StaticPageLayout
      eyebrow="Full-Stack Software Engineer"
      title={TITLE}
      breadcrumb="About"
      maxWidth="max-w-5xl"
      structuredData={structuredData}
      intro="I'm a software engineer focused on full-stack product development and applied AI, based in Pune, India. I turn product requirements into accessible interfaces, reliable APIs, and maintainable data workflows."
    >
      <section aria-labelledby="work">
        <div className="bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
            <Image
              src="/assets/images/swapnil.png"
              alt="Swapnil Sanap"
              width={160}
              height={160}
              priority
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-2xl object-cover border-2 border-(--dark)/10 dark:border-white/15 shadow-md shrink-0"
            />
            <div className="flex-1 text-center md:text-left">
              <h2 id="work" className="text-2xl sm:text-3xl font-bold text-(--dark) dark:text-white">
                What I do
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-(--dark)/80 dark:text-white/80">
                At DXC Technology, I work with Python services, machine-learning workflows, and LLM integrations.
                Previously, I built and improved web and mobile experiences for the University of Illinois Springfield
                using React, Node.js, and React Native. My own projects use Next.js, React Native, Tailwind CSS, Firebase, Claude, and the Gemini API.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-(--dark)/80 dark:text-white/80">
                I&apos;m open to full-time software engineering roles and select freelance web products.
              </p>

              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                <a
                  href="mailto:hello@swapnilsanap7.com" data-track-event="email_click" data-track-location="about"
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all duration-200"
                >
                  Email Me
                </a>
                <Link
                  href="/resume" data-track-event="resume_view" data-track-location="about"
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-xl bg-(--dark)/5 dark:bg-white/10 hover:bg-(--dark)/10 dark:hover:bg-white/15 border border-(--dark)/15 dark:border-white/15 text-(--dark) dark:text-white text-sm font-semibold transition-colors"
                >
                  View Resume
                </Link>
                <a
                  href="https://www.linkedin.com/in/swapnilsanap7/" data-track-event="linkedin_click" data-track-location="about"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-medium text-(--dark)/85 dark:text-white/85 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Swapnilsanap7" data-track-event="github_click" data-track-location="about"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-medium text-(--dark)/85 dark:text-white/85 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="timeline">
        <h2 id="timeline" className="text-2xl sm:text-3xl font-bold text-(--dark) dark:text-white mb-6">
          Experience &amp; Education
        </h2>
        <ol className="space-y-6">
          {EXPERIENCE_DATA.map((item) => (
            <li key={item.id}>
              <ExperienceEntryCard
                item={item}
                sectionTypes={['list', 'impact']}
                headingAs="h3"
                className="p-5 sm:p-6"
              />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="featured">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <h2 id="featured" className="text-2xl sm:text-3xl font-bold text-(--dark) dark:text-white">
            Selected Projects
          </h2>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/projects" data-track-event="navigation_click" data-track-location="about" data-track-destination="/projects" className="text-blue-600 dark:text-blue-400 hover:underline">
              Explore all projects →
            </Link>
            <Link href="/resume" data-track-event="navigation_click" data-track-location="about" data-track-destination="/resume" className="text-blue-600 dark:text-blue-400 hover:underline">
              Full resume →
            </Link>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {PROJECTS_LIST.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`} data-track-event="project_card_click" data-track-location="about" data-track-project-name={project.title}
                className="group flex flex-col justify-between h-full rounded-2xl bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 p-5 shadow-md transition-all duration-200 hover:border-blue-500/40 hover:shadow-lg"
              >
                <div>
                  <h3 className="text-lg font-bold text-(--dark) dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-(--dark)/75 dark:text-white/75">
                    {project.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-(--dark)/8 dark:bg-white/10 px-2.5 py-0.5 text-xs font-medium text-(--dark)/80 dark:text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </StaticPageLayout>
  );
}
