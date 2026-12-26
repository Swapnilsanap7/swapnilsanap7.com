import Image from 'next/image';
import Link from 'next/link';
import StaticPageLayout from '../../components/features/StaticPageLayout';
import { PROJECTS_LIST } from '../../lib/constants';
import {
  SITE_URL,
  generateBreadcrumbSchema,
  generateProjectsCollectionSchema,
} from '../../lib/utils/seo';

const TITLE = 'Projects by Swapnil Sanap';
const DESCRIPTION =
  'Web, mobile, and AI products by Swapnil Sanap: SafeSpend, SplitExpense, an ecommerce showcase, and more, built with Next.js, React Native, TypeScript, and Firebase.';

export const metadata = {
  title: 'Projects',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/projects`,
    siteName: 'Swapnil Sanap Portfolio',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1731, height: 909, alt: 'Projects by Swapnil Sanap' }],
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

export default function ProjectsPage() {
  const structuredData = [
    generateProjectsCollectionSchema(PROJECTS_LIST),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ]),
  ];

  return (
    <StaticPageLayout
      eyebrow="Selected Work"
      title="Projects"
      breadcrumb="Projects"
      maxWidth="max-w-6xl"
      structuredData={structuredData}
      intro="Products I've designed and built end to end, from personal finance and expense sharing to ecommerce interfaces. Each case study covers the problem, the stack, and the solution."
    >
      <ul className="grid gap-6 sm:gap-8 md:grid-cols-2">
        {PROJECTS_LIST.map((project, index) => (
          <li
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 shadow-lg transition-all duration-300 hover:shadow-xl hover:border-blue-500/30"
          >
            <Link
              href={`/projects/${project.slug}`}
              data-track-event="project_card_click" data-track-location="projects_page" data-track-project-name={project.title}
              className="relative aspect-video w-full overflow-hidden bg-black/10 dark:bg-black/30 block"
              aria-label={`Open ${project.title} case study`}
            >
              <Image
                src={project.imageSrc}
                alt={`${project.title} preview`}
                fill
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-(--dark) dark:text-white">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {project.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-(--dark)/75 dark:text-white/75">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-(--dark)/8 dark:bg-white/10 border border-(--dark)/10 dark:border-white/10 px-3 py-1 text-xs font-medium text-(--dark)/85 dark:text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Read the ${project.title} case study`}
                  className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-500/20 transition-all duration-200"
                >
                  Read Case Study
                </Link>
                {project.liveDemoLink && (
                  <a
                    href={project.liveDemoLink}
                    data-track-event="live_demo_click" data-track-location="projects_page" data-track-project-name={project.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Live Demo`}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-medium text-(--dark) dark:text-white transition-colors"
                  >
                    Live Demo
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    data-track-event="project_code_click" data-track-location="projects_page" data-track-project-name={project.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl border border-(--dark)/15 dark:border-white/15 hover:bg-(--dark)/5 dark:hover:bg-white/10 text-sm font-medium text-(--dark) dark:text-white transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </StaticPageLayout>
  );
}
