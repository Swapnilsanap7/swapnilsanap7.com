import Image from 'next/image';
import Link from 'next/link';

export const EXPERIENCE_THEME_STYLES = {
  indigo: {
    text: 'text-indigo-600 dark:text-indigo-400',
    tag: 'bg-indigo-100/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-500/20',
    detailText: 'text-indigo-800 dark:text-indigo-300',
    detailBg: 'bg-indigo-50/80 dark:bg-indigo-900/20 border border-indigo-200/60 dark:border-indigo-500/20',
  },
  purple: {
    text: 'text-purple-600 dark:text-purple-400',
    tag: 'bg-purple-100/80 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-500/20',
    detailText: 'text-purple-800 dark:text-purple-300',
    detailBg: 'bg-purple-50/80 dark:bg-purple-900/20 border border-purple-200/60 dark:border-purple-500/20',
  },
  blue: {
    text: 'text-blue-600 dark:text-blue-400',
    tag: 'bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/20',
    detailText: 'text-blue-800 dark:text-blue-300',
    detailBg: 'bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200/60 dark:border-blue-500/20',
  },
  green: {
    text: 'text-green-700 dark:text-green-400',
    tag: 'bg-green-100/80 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200/60 dark:border-green-500/20',
    detailText: 'text-green-800 dark:text-green-300',
    detailBg: 'bg-green-50/80 dark:bg-green-900/20 border border-green-200/60 dark:border-green-500/20',
  },
};

function OrgLogo({ logoSrc, company }) {
  const hasThemeVariants = typeof logoSrc === 'object' && logoSrc !== null;
  const wrapperBg = hasThemeVariants ? 'bg-white dark:bg-white/10' : 'bg-white';

  return (
    <div
      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl p-2 shadow-sm border border-(--dark)/10 dark:border-white/10 shrink-0 flex items-center justify-center ${wrapperBg}`}
    >
      {hasThemeVariants ? (
        <>
          <Image
            src={logoSrc.light}
            alt={`${company} logo`}
            width={32}
            height={32}
            className="w-8 h-8 object-contain dark:hidden"
          />
          <Image
            src={logoSrc.dark}
            alt={`${company} logo`}
            width={32}
            height={32}
            className="w-8 h-8 object-contain hidden dark:block"
          />
        </>
      ) : (
        <Image
          src={logoSrc}
          alt={`${company} logo`}
          width={32}
          height={32}
          className="w-8 h-8 object-contain"
        />
      )}
    </div>
  );
}

function renderExperienceSection(section, styles) {
  switch (section.type) {
    case 'list':
      return (
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed text-(--dark)/85 dark:text-white/85">
          {section.items.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      );
    case 'grid':
      return (
        <div className="flex flex-wrap gap-2">
          {section.items.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-(--dark)/8 dark:bg-white/10 border border-(--dark)/10 dark:border-white/10 px-3 py-1 text-xs sm:text-sm font-medium text-(--dark)/85 dark:text-white/85"
            >
              {skill}
            </span>
          ))}
        </div>
      );
    case 'impact':
      return (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {section.items.map((impact, index) => (
            <div
              key={index}
              className="rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-2.5 text-sm leading-relaxed"
            >
              <span className="font-semibold text-green-700 dark:text-green-300">
                {impact.highlight}
              </span>
              <span className="text-(--dark)/85 dark:text-white/85">{impact.text}</span>
            </div>
          ))}
        </div>
      );
    case 'cards':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {section.items.map((card) => (
            <div
              key={card.name}
              className="rounded-xl bg-(--dark)/5 dark:bg-white/5 border border-(--dark)/10 dark:border-white/10 p-3.5"
            >
              <p className={`text-sm font-semibold ${styles.detailText}`}>{card.name}</p>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-(--dark)/75 dark:text-white/75">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      );
    case 'text_box':
    case 'text_box_alt':
      return (
        <p className={`rounded-xl p-3.5 text-sm leading-relaxed ${styles.detailBg} text-(--dark)/85 dark:text-white/85`}>
          {section.text}
        </p>
      );
    default:
      return null;
  }
}

/**
 * Shared server-rendered experience/education glass card used by /about and /resume.
 */
export function ExperienceEntryCard({
  item,
  sectionTypes = ['list', 'impact'],
  headingAs = 'h3',
  headingId,
  className = '',
}) {
  const styles = EXPERIENCE_THEME_STYLES[item.themeColor] || EXPERIENCE_THEME_STYLES.indigo;
  const Heading = headingAs;
  const SubHeading = headingAs === 'h2' ? 'h3' : 'h4';
  const visibleSections = item.sections.filter((s) => sectionTypes.includes(s.type));

  return (
    <div
      className={`bg-white/30 dark:bg-gray-800/40 backdrop-blur-md border border-(--dark)/10 dark:border-white/10 rounded-2xl shadow-lg transition-colors duration-300 hover:border-blue-500/30 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <OrgLogo logoSrc={item.logoSrc} company={item.company} />
          <div className="min-w-0">
            <Heading
              id={headingId}
              className="text-lg sm:text-xl font-bold leading-snug text-(--dark) dark:text-white"
            >
              {item.title}
            </Heading>
            <p className="text-sm sm:text-base text-(--dark)/75 dark:text-white/75">
              {item.company}
            </p>
          </div>
        </div>
        <span className={`text-xs sm:text-sm font-semibold sm:text-right shrink-0 ${styles.text}`}>
          {item.duration}
        </span>
      </div>

      {item.tags?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 text-xs sm:text-sm font-medium ${styles.tag}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {visibleSections.length > 0 && (
        <div className="mt-5 pt-4 border-t border-(--dark)/10 dark:border-white/10 space-y-4">
          {visibleSections.map((section) => (
            <div key={section.title}>
              <SubHeading className="text-sm font-semibold uppercase tracking-wide text-(--dark)/70 dark:text-white/70 mb-2">
                {section.title}
              </SubHeading>
              {renderExperienceSection(section, styles)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Server-rendered shell for SEO pages (/about, /projects, /resume).
 * Emits JSON-LD, a glass breadcrumb pill, responsive header, and optional CTA row.
 */
export default function StaticPageLayout({
  title,
  intro,
  eyebrow,
  breadcrumb,
  actions,
  maxWidth = 'max-w-5xl',
  structuredData = [],
  children,
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <article
        className={`relative z-10 ${maxWidth} mx-auto px-0 sm:px-2 pt-8 pb-16 sm:pt-12 sm:pb-20 md:pt-14 md:pb-24 text-(--dark) dark:text-(--light)`}
      >
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="inline-flex items-center gap-2 rounded-full bg-(--dark)/5 dark:bg-white/5 backdrop-blur-sm border border-(--dark)/10 dark:border-white/10 px-4 py-1.5 text-xs sm:text-sm text-(--dark)/70 dark:text-white/70">
            <li>
              <Link
                href="/"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-50">/</li>
            <li aria-current="page" className="font-medium text-(--dark) dark:text-white">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <header>
          {eyebrow && (
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-(--dark) dark:text-white">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-(--dark)/75 dark:text-white/75 max-w-3xl">
              {intro}
            </p>
          )}
          {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
        </header>

        <div className="mt-10 sm:mt-14 space-y-12 sm:space-y-16">{children}</div>
      </article>
    </>
  );
}
