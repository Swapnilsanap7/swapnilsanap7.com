/**
 * Projects Data Constants
 * Shared project data for portfolio list and detail pages
 */

export const PROJECTS_DATA = {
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
    title: 'Safe Spend',
    subtitle: 'Personal finance app with Gemini receipt OCR and budget coaching',
    description: 'Next.js and Firebase personal finance app with Gemini 2.5 Flash receipt scanning and a ledger-aware AI coach.',
    fullDescription: 'Safe Spend is a personal finance web application built with Next.js, Firebase, and Google Gemini. It helps users track cash flow, extract structured transactions from receipt photos, monitor savings goals and monthly bills, and ask questions against their own ledger.',
    displayType: 'browser',
    imageSrc: '/project/safe-spend/thumbnail.png',
    detailImage: '/project/safe-spend/hero.png',
    githubLink: 'https://github.com/Swapnilsanap7/safe-spend',
    liveDemoLink: 'https://safe-spend-three.vercel.app/',
    techStack: ['Next.js', 'TailwindCSS', 'Firebase', 'Gemini AI'],
    hero: {
      tagline: 'Personal finance dashboard with receipt OCR and AI coaching',
      mainImage: '/project/safe-spend/hero.png'
    },
    features: [
      { icon: '🤖', title: 'Ledger-Aware AI Coach', description: 'Ask budgeting questions answered with real-time transaction and goal context.' },
      { icon: '🧾', title: 'Receipt OCR', description: 'Parse uploaded receipts into categorized ledger entries via Gemini 2.5 Flash.' },
      { icon: '⚡', title: 'Fast Dashboard Reads', description: 'Parallelized Firestore queries and local session checks keep navigation snappy.' },
      { icon: '🔒', title: 'Server-Only AI Calls', description: 'Gemini API keys and sensitive processing stay strictly inside Server Actions.' }
    ],
    techStackDetailed: [
      { name: 'Next.js', icon: '/icons/next.js.svg', description: 'App Router with Server Actions for server-side AI and auth handling.' },
      { name: 'TailwindCSS', icon: '/icons/tailwind.svg', description: 'Utility-first styling with dark and light theme support.' },
      { name: 'Firebase', icon: '/icons/firebase-light-m.svg', iconDark: '/icons/firebase-dark-m.svg', description: 'Firestore storage and authentication protected by security rules.' },
      { name: 'Gemini AI', icon: '/icons/google-gemini.svg', description: 'Google Gemini 2.5 Flash for receipt OCR and contextual budgeting advice.' }
    ],
    gallery: [
      '/project/safe-spend/hero.png'
    ],
    caseStudy: {
      challenge: 'Adding AI receipt parsing and conversational advice to a personal finance tracker without exposing API keys or slowing down initial page loads.',
      solution: 'Moved all Gemini calls into Next.js Server Actions alongside strict Firestore rules, and parallelized ledger reads with local session checks.'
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
