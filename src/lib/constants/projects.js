/**
 * Projects Data Constants
 * Shared project data for portfolio list and detail pages
 */

export const PROJECTS_DATA = {
  'doc-eval-bench': {
    slug: 'doc-eval-bench',
    title: 'doc-eval-bench',
    subtitle: 'AI evaluation harness that measures document-extraction models instead of guessing',
    description: 'Benchmark and eval harness for invoice extraction: 40 stratified PDFs, deterministic scoring (schema, math invariants, Hungarian line-item F1), live results with free models — 100% F1 on text documents and 100% on degraded scans.',
    fullDescription: 'doc-eval-bench is an exam paper for AI models that read invoices. Forty realistic invoice/PO PDFs across four difficulty tiers (clean digital, complex tables, degraded scans, edge cases) each carry a validated ground-truth answer key. Four interchangeable pipelines — text extraction plus small LLM, layout-aware parsing, native VLM, and open-weights VLM — are scored deterministically with schema validation, arithmetic reconciliation, critical-field exact match, and order-invariant Hungarian line-item F1. No LLM-as-judge. Live-verified free: a tiny 1.7B model scored 100% F1 on every document with a text layer, and qwen2.5vl:7b via local Ollama scored 100% on all 10 degraded scans.',
    displayType: 'browser',
    imageSrc: '/project/doc-eval-bench/thumbnail.svg',
    detailImage: '/project/doc-eval-bench/hero.svg',
    githubLink: 'https://github.com/Swapnilsanap7/doc-eval-bench',
    liveDemoLink: 'https://doc-eval-bench.vercel.app',
    techStack: ['Python', 'Pydantic', 'Ollama', 'Next.js', 'GitHub Actions'],
    hero: {
      tagline: 'Measured, not just prompted — 100% F1 on text docs and scans, both with free models',
      mainImage: '/project/doc-eval-bench/hero.svg'
    },
    features: [
      { icon: '🎯', title: 'Deterministic Scoring', description: 'Schema validation with repair retry, math-invariant reconciliation, and Hungarian line-item F1 — no LLM-as-judge.' },
      { icon: '🧾', title: '40 Stratified Documents', description: 'Clean digital, complex tables, degraded scans with zero text layer, and edge cases, each with a validated ground-truth key.' },
      { icon: '🔀', title: '4 Interchangeable Pipelines', description: 'Text + small LLM, layout-aware parsing, native VLM, and open-weights VLM behind one scorer, so numbers stay comparable.' },
      { icon: '📊', title: 'Live Dashboard + CI Gate', description: 'Static Next.js leaderboard with JSON diff viewer, OpenTelemetry traces, FastMCP server, and a GitHub Actions regression gate.' }
    ],
    techStackDetailed: [
      { name: 'Python', icon: '/icons/python.svg', description: 'Eval runner, pipelines, and scorer with 16 passing tests.' },
      { name: 'Next.js', icon: '/icons/next.js.svg', description: 'Static results dashboard deployed on Vercel.' },
      { name: 'TailwindCSS', icon: '/icons/tailwind.svg', description: 'Dashboard styling with leaderboard, Pareto chart, and diff viewer.' }
    ],
    gallery: [
      '/project/doc-eval-bench/hero.svg',
      '/project/doc-eval-bench/gallery-2.svg',
      '/project/doc-eval-bench/gallery-3.svg'
    ],
    caseStudy: {
      challenge: 'Teams pick document-extraction models by demo quality, then discover silent failures on scans, tables, and totals in production.',
      solution: 'Built a ground-truth benchmark with deterministic scoring and ran it live for free: text pipelines are perfect where a text layer exists and score 0% on scans, while a free vision model scores 100% on all 10 scans — so routing by text density is measured, not guessed.'
    }
  },
  'portfolio-website': {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    subtitle: 'Next.js App Router portfolio with static SEO and custom analytics',
    description: 'Static Next.js portfolio featuring JSON-LD structured data, a Turnstile-protected contact API, and GTM/GA4 event tracking.',
    fullDescription: 'Built with the Next.js App Router and Tailwind CSS to present my engineering work through statically prerendered pages. It pairs server-rendered metadata and JSON-LD schemas with a rate-limited contact API, accessible modals, and custom GTM/GA4 analytics.',
    displayType: 'browser',
    imageSrc: '/project/portfolio/thumbnail.jpg',
    detailImage: '/project/portfolio/hero.png',
    githubLink: 'https://github.com/swapnilsanap7/Personal-Portfolio',
    liveDemoLink: 'https://swapnilsanap7.com',
    techStack: ['Next.js', 'TailwindCSS', 'GSAP'],
    hero: {
      tagline: 'Next.js App Router portfolio with static SEO and custom analytics',
      mainImage: '/project/portfolio/hero.png'
    },
    features: [
      { icon: '🔍', title: 'Static SEO & JSON-LD', description: 'Prerendered metadata, canonical URLs, sitemap, and Person/Project schemas' },
      { icon: '🛡️', title: 'Protected Contact API', description: 'Cloudflare Turnstile, Upstash Redis rate limiting, and TLS SMTP delivery' },
      { icon: '♿', title: 'Accessible Interactions', description: 'Focus-trapped image gallery, keyboard navigation, and reduced-motion support' },
      { icon: '📊', title: 'Event Analytics', description: 'Route-change tracking, resume downloads, and outbound link events via GTM/GA4' }
    ],
    techStackDetailed: [
      { name: 'Next.js', icon: '/icons/next.js.svg', description: 'App Router with static generation and API route handlers' },
      { name: 'TailwindCSS', icon: '/icons/tailwind.svg', description: 'Utility-first styling with dark/light CSS variables' },
      { name: 'GSAP', icon: '/icons/js.svg', description: 'Scroll-triggered animations gated on prefers-reduced-motion' }
    ],
    gallery: [
      '/project/portfolio/hero.png',
      '/project/portfolio/gallery-2.png',
      '/project/portfolio/gallery-3.png'
    ],
    caseStudy: {
      challenge: 'Balancing interactive visuals and custom analytics tracking without hurting Core Web Vitals or hiding content from search crawlers.',
      solution: 'Kept all pages statically prerendered with server-side JSON-LD, guarded interactive widgets behind viewport and reduced-motion checks, and consolidated project data in shared modules.'
    }
  },
  'safe-spend': {
    slug: 'safe-spend',
    title: 'SafeSpend',
    subtitle: 'Cross-platform personal finance suite for web and mobile with AI coaching',
    description: 'Next.js web dashboard and React Native / Expo mobile app synced with Firebase, featuring deterministic safe-to-spend planning, Gmail bank-alert & PDF statement ingestion, receipt OCR, and AI coaching.',
    fullDescription: 'SafeSpend is a privacy-oriented personal finance suite built across Next.js for the web and React Native (Expo, TypeScript) for mobile, unified by Firebase. It calculates what is genuinely safe to spend until your next income date while protecting upcoming obligations, essentials, and savings targets—combining interactive web analytics, CSV/XLSX imports, read-only Gmail bank-alert sync for Indian banks and UPI, PDF statement extraction, receipt OCR, biometric/PIN protection, and Sage AI smart actions.',
    displayType: 'browser',
    imageSrc: '/project/safe-spend/thumbnail.png',
    detailImage: '/project/safe-spend/hero.png',
    githubLink: 'https://github.com/Swapnilsanap7/safe-spend',
    liveDemoLink: 'https://safe-spend-three.vercel.app/',
    techStack: ['Next.js', 'React Native', 'TypeScript', 'Firebase', 'TailwindCSS'],
    hero: {
      tagline: 'Know what is safe to spend until your next paycheck—across web and mobile',
      mainImage: '/project/safe-spend/hero.png'
    },
    features: [
      { icon: '🛡️', title: 'Safe-to-Spend Engine', description: 'Deterministic paise-precision allowance gauge, credit card tracking, health audit, and shortfall recovery plans.' },
      { icon: '📥', title: 'Multi-Channel Capture', description: 'Read-only Gmail bank/UPI alert sync, PDF/CSV/XLSX statement imports, and camera receipt OCR with deduplication.' },
      { icon: '🤖', title: 'Sage AI Coach & Actions', description: 'Ledger-aware AI assistant that answers budget questions and proposes batch recategorization, merchant rules, and goals.' },
      { icon: '🔒', title: 'Cross-Platform & Private', description: 'Real-time Firebase sync between web and Expo mobile apps, with Face ID/PIN lock and Stealth Mode.' }
    ],
    techStackDetailed: [
      { name: 'Next.js', icon: '/icons/next.js.svg', description: 'App Router web dashboard with Recharts analytics, Server Actions, and API routes.' },
      { name: 'React Native', icon: '/icons/react.svg', description: 'Cross-platform Expo mobile companion with biometric lock, haptics, and PDF extraction.' },
      { name: 'TypeScript', icon: '/icons/ts.svg', description: 'Deterministic safe-to-spend and reconciliation domain engines backed by 19 automated test suites.' },
      { name: 'Firebase', icon: '/icons/firebase-light-m.svg', iconDark: '/icons/firebase-dark-m.svg', description: 'Authentication and real-time cloud state sync protected by Firestore security rules.' },
      { name: 'TailwindCSS', icon: '/icons/tailwind.svg', description: 'Responsive web styling with dark and light themes.' }
    ],
    gallery: [
      '/project/safe-spend/hero.png',
      '/project/safe-spend/gallery-2.png',
      '/project/safe-spend/gallery-3.png'
    ],
    caseStudy: {
      challenge: 'Manual expense trackers fail salaried UPI-heavy users because incomplete logs create false precision, while bank aggregators raise privacy concerns across web and mobile workflows.',
      solution: 'Paired a Next.js web dashboard and a local-first React Native TypeScript domain engine (19 automated test suites) over unified Firebase sync—ingesting verified bank emails, PDF/CSV statements, and receipt OCR with explicit uncertainty and guided recovery.'
    }
  },
  'ecommerce-showcase': {
    slug: 'ecommerce-showcase',
    title: 'Ecommerce Showcase',
    subtitle: 'Responsive storefront UI built with vanilla HTML, CSS, and JavaScript',
    description: 'Responsive ecommerce front-end built with semantic HTML, CSS, and vanilla JavaScript featuring product grids and scroll animations.',
    fullDescription: 'A responsive storefront interface built without framework overhead using semantic HTML, CSS Grid/Flexbox, and vanilla JavaScript. Focused on clean product hierarchy, interactive category views, and cross-device layout stability.',
    displayType: 'browser',
    imageSrc: '/project/E-Commerce/thumbnail.jpg',
    detailImage: '/project/E-Commerce/hero.jpg',
    githubLink: 'https://github.com/Swapnilsanap7/Ecommerce-Showcase',
    liveDemoLink: 'https://swapnilsanap7.github.io/Ecommerce-Showcase/',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    hero: {
      tagline: 'Lightweight storefront UI with zero framework dependencies',
      mainImage: '/project/E-Commerce/hero.jpg'
    },
    features: [
      { icon: '🛒', title: 'Product Grid Layout', description: 'Structured product cards with clear pricing and hierarchy' },
      { icon: '🎞️', title: 'Lightweight Interactions', description: 'Vanilla JS scroll and hover transitions without heavy runtime bundles' },
      { icon: '📱', title: 'Responsive Breakpoints', description: 'Grid and flex layouts tested across mobile, tablet, and desktop widths' },
      { icon: '🎨', title: 'Consistent Design Tokens', description: 'Reusable CSS custom properties for spacing and typography' }
    ],
    techStackDetailed: [
      { name: 'HTML', icon: '/icons/html.svg', description: 'Semantic document structure' },
      { name: 'CSS', icon: '/icons/css.svg', description: 'Grid/Flexbox layout and responsive styling' },
      { name: 'JavaScript', icon: '/icons/js.svg', description: 'DOM interactions and scroll animations' }
    ],
    gallery: [
      '/project/E-Commerce/hero.jpg',
      '/project/E-Commerce/gallery-2.png',
      '/project/E-Commerce/gallery-3.png'
    ],
    caseStudy: {
      challenge: 'Structuring an image-heavy product storefront that stays fast and readable on small screens without relying on a UI library.',
      solution: 'Built modular CSS Grid product sections and lightweight vanilla JavaScript event handlers so interactions remain responsive across screen sizes.'
    }
  },
  'splitxpense': {
    slug: 'splitxpense',
    title: 'SplitExpense: Bill Splitting Web App',
    subtitle: 'Group expense tracker with even/custom splits and live balance settlement',
    description: 'Next.js and Firebase web rewrite of SplitExpense for creating groups, logging shared expenses, and tracking real-time balances.',
    fullDescription: 'The Next.js and Firebase web edition of SplitExpense, rebuilt from an earlier React/PostgreSQL project. Users can organize shared groups, split bills evenly or with custom member amounts, and see live net balances to settle debts without manual spreadsheets.',
    displayType: 'browser',
    imageSrc: '/project/splitxpense/thumbnail.png',
    detailImage: '/project/splitxpense/hero.png',
    githubLink: 'https://github.com/Swapnilsanap7/splitexpense-web',
    liveDemoLink: 'https://splitexpense-web.vercel.app',
    techStack: ['Next.js', 'TailwindCSS', 'Firebase'],
    hero: {
      tagline: 'Track shared group expenses and settle balances in real time.',
      mainImage: '/project/splitxpense/hero.png'
    },
    features: [
      { icon: '👥', title: 'Group Expense Ledgers', description: 'Organize trips, roommates, or events into separate group ledgers.' },
      { icon: '💸', title: 'Even & Custom Splits', description: 'Divide expenses equally or specify exact per-member shares.' },
      { icon: '📊', title: 'Live Balance Summary', description: 'Automatically calculate who owes whom as expenses are added or settled.' },
      { icon: '⚡', title: 'Real-Time Sync', description: 'Instant updates across group members backed by Firebase.' }
    ],
    techStackDetailed: [
      { name: 'Next.js', icon: '/icons/next.js.svg', description: 'App Router for fast routing and server-rendered views.' },
      { name: 'TailwindCSS', icon: '/icons/tailwind.svg', description: 'Responsive component styling across mobile and desktop.' },
      { name: 'Firebase', icon: '/icons/firebase-light-m.svg', iconDark: '/icons/firebase-dark-m.svg', description: 'Authentication and real-time shared expense storage.' }
    ],
    gallery: [
      '/project/splitxpense/hero.png',
      '/project/splitxpense/gallery-2.png',
      '/project/splitxpense/gallery-3.png'
    ],
    caseStudy: {
      challenge: 'Keeping multi-person balances accurate when expenses are split unevenly, edited, or partially settled in real time.',
      solution: 'Modeled deterministic balance aggregation per group on top of Firebase listeners so every member sees consistent net amounts immediately.'
    }
  },
  'progate-to-modern-web': {
    slug: 'progate-to-modern-web',
    title: 'Progate to Modern Web',
    subtitle: 'Before-and-after rebuild of an early college site using semantic HTML & CSS',
    description: 'A side-by-side rebuild comparing an early college project against a semantic, mobile-first implementation.',
    fullDescription: 'This project revisits an early site I built in college with Progate and rebuilds it from scratch using semantic HTML5, Flexbox and CSS Grid, compressed assets, and minimal JavaScript to highlight how my engineering fundamentals evolved.',
    displayType: 'browser',
    imageSrc: '/project/webio/thumbnail.png',
    detailImage: '/project/webio/hero.png',
    githubLink: 'https://github.com/Swapnilsanap7/web.io',
    liveDemoLink: 'https://swapnilsanap7.github.io/web.io',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    hero: {
      tagline: 'Then vs. Now — revisiting an early college project with web standards',
      mainImage: '/project/webio/hero.png'
    },
    features: [
      { icon: '🧭', title: 'Semantic HTML5', description: 'Replaced nested divs with landmarks, proper headings, and accessible markup.' },
      { icon: '⚙️', title: 'Flexbox & Grid', description: 'Replaced brittle positioning with maintainable Flexbox and CSS Grid layouts.' },
      { icon: '🚀', title: 'Asset Optimization', description: 'Trimmed stylesheet overhead and removed unnecessary JavaScript.' },
      { icon: '🔁', title: 'Mobile-First Layout', description: 'Responsive breakpoints designed to adapt cleanly from small phones upward.' }
    ],
    techStackDetailed: [
      { name: 'HTML5', icon: '/icons/html.svg', description: 'Semantic landmarks and accessible document structure.' },
      { name: 'CSS3', icon: '/icons/css.svg', description: 'Flexbox, CSS Grid, and custom properties.' },
      { name: 'JavaScript', icon: '/icons/js.svg', description: 'Minimal vanilla JS for interactive toggles.' }
    ],
    gallery: [
      '/project/webio/hero.png',
      '/project/webio/gallery-2.png'
    ],
    caseStudy: {
      challenge: 'Preserving the content and intent of an early static site while replacing rigid desktop-only markup with accessible, responsive code.',
      solution: 'Rewrote the markup with semantic HTML5 landmarks, rebuilt the layout in CSS Grid/Flexbox, and trimmed asset weight.'
    }
  }
};

export const PROJECTS_LIST = Object.values(PROJECTS_DATA);
