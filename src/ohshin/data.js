import subAgentsShot from '../assets/projects/sub-agents.jpg'
import codejeetShot from '../assets/projects/codejeet.jpg'
import papadStoreShot from '../assets/projects/papad-store.jpg'

export const socials = [
  {
    label: 'X',
    href: 'https://x.com/Adinath302',
    aria: 'X',
    size: 'h-5 w-5 sm:h-5.5 sm:w-5.5',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/adinath.codes',
    aria: 'Instagram',
    size: 'h-6 w-6 sm:h-7 sm:w-7',
  },
  {
    label: 'Mail',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=adinathgaware23072003@gmail.com',
    aria: 'Mail',
    size: 'h-5 w-5 sm:h-6 sm:w-6',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/adinath-gaware-97a68225a/',
    aria: 'LinkedIn',
    size: 'h-5 w-5 sm:h-6 sm:w-6',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/adinath302',
    aria: 'GitHub',
    size: 'h-5 w-5 sm:h-6 sm:w-6',
  },
]

const heroTitle = 'hi, im adinath.'
const heroSubtitle = 'engineer. designer. shipper.'
const TITLE_CHAR_DELAY = 55
const TITLE_START_DELAY = 350
const SUBTITLE_CHAR_DELAY = 38
const SUBTITLE_START_DELAY = heroTitle.length * TITLE_CHAR_DELAY + 500
const CHAR_TRANSITION = 700 // .char-reveal transition duration in index.css

// GlitchText applies startDelay twice — once to flip `started`, once as each
// character's transition-delay — so the real settle time doubles it.
const settleAt = (text, charDelay, startDelay) =>
  startDelay * 2 + (text.length - 1) * charDelay + CHAR_TRANSITION

export const hero = {
  title: heroTitle,
  subtitle: heroSubtitle,
  titleCharDelay: TITLE_CHAR_DELAY,
  titleStartDelay: TITLE_START_DELAY,
  subtitleCharDelay: SUBTITLE_CHAR_DELAY,
  subtitleStartDelay: SUBTITLE_START_DELAY,
  // ms until the last character has finished resolving — HeroBackdrop waits
  // for this before starting its scan-in.
  settledAt: Math.max(
    settleAt(heroTitle, TITLE_CHAR_DELAY, TITLE_START_DELAY),
    settleAt(heroSubtitle, SUBTITLE_CHAR_DELAY, SUBTITLE_START_DELAY),
  ),
  available: true,
  availability: 'open to work',
  actions: [
    { label: 'view work', href: '/work', primary: true },
    { label: 'get resume', href: '/resume', primary: false },
  ],
  now: [
    { label: 'building', value: 'sub-agents directory — prompts + MCP index' },
    { label: 'last shipped', value: 'codejeet — 17k company-wise questions' },
    { label: 'reading', value: 'designing data-intensive applications' },
  ],
}

export const about = {
  profile: 'profile / adinath',
  location: 'mumbai / pune, india',
  tags: ['frontend', 'zero-to-one', 'design systems', 'react', 'react.next', 'side-quests'],
  paragraphs: [
    'Front-End Engineer who thrives in the zero-to-one phase — partnering with founders to define products, ship MVPs in weeks, and iterate on real user feedback.',
    'Based in India, I build fast, polished web experiences with React, Next.js and TypeScript. I love turning ambiguous ideas into shipped, usable products.',
    "I've built everything from a curated directory of Claude Code sub-agent prompts and MCP servers to a 17,000+ company-wise DSA learning platform, Codejeet.",
    'When I am not shipping, I am exploring design systems, web performance, and the occasional open-source rabbit hole.',
  ],
}

export const books = [
  {
    id: 'clean-code',
    title: 'Clean Code',
    authors: ['Robert C. Martin'],
    publishedDate: '2008',
    thumbnail: 'https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg',
  },
  {
    id: 'pragmatic-programmer',
    title: 'The Pragmatic Programmer',
    authors: ['Andrew Hunt', 'David Thomas'],
    publishedDate: '1999',
    thumbnail: 'https://covers.openlibrary.org/b/isbn/9780201616224-M.jpg',
  },
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    authors: ['Peter Thiel'],
    publishedDate: '2014',
    thumbnail: 'https://covers.openlibrary.org/b/isbn/9780804139298-M.jpg',
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    authors: ['James Clear'],
    publishedDate: '2018',
    thumbnail: 'https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg',
  },
  {
    id: 'ddia',
    title: 'Designing Data-Intensive Applications',
    authors: ['Martin Kleppmann'],
    publishedDate: '2017',
    thumbnail: 'https://covers.openlibrary.org/b/isbn/9781449373320-M.jpg',
  },
  {
    id: 'ydkjs',
    title: "You Don't Know JS",
    authors: ['Kyle Simpson'],
    publishedDate: '2015',
    thumbnail: 'https://covers.openlibrary.org/b/id/7158376-M.jpg',
  },
]

export const work = {
  metaLeft: 'work / output',
  metaCenter: 'scroll / inspect',
  kicker: 'teams, roles and projects',
}

// Numbers pulled from the public GitHub API on 2026-12-06. metrics.js refreshes
// them in the browser and falls back to these if the API is rate limited.
export const reach = {
  title: 'reach',
  label: 'from github',
  note: 'Read from the public GitHub API when this page loads, then cached for six hours.',
  cards: [
    {
      key: 'repos',
      icon: 'github',
      index: '01',
      metric: '753',
      metricLabel: 'public repos',
      href: 'https://github.com/adinath302?tab=repositories',
    },
    {
      key: 'followers',
      icon: 'github',
      index: '02',
      metric: '5',
      metricLabel: 'followers',
      href: 'https://github.com/adinath302?tab=followers',
    },
    {
      key: 'years',
      icon: 'clock',
      index: '03',
      metric: '3',
      metricLabel: 'years shipping',
      href: null,
    },
  ],
}

export const techStack = [
  { name: 'React', icon: 'react', accent: true },
  { name: 'Next.js', icon: 'next', accent: true },
  { name: 'TypeScript', icon: 'typescript', accent: true },
  { name: 'JavaScript', icon: 'javascript', accent: true },
  { name: 'Tailwind', icon: 'tailwind', accent: false },
  { name: 'Vite', icon: 'vite', accent: false },
  { name: 'GSAP', icon: 'gsap', accent: false },
  { name: 'TanStack Query', icon: 'query', accent: false },
  { name: 'Zustand', icon: 'zustand', accent: true },
  { name: 'Framer Motion', icon: 'framer', accent: true },
  { name: 'Prisma', icon: 'prisma', accent: false },
  { name: 'shadcn/ui', icon: 'shadcn', accent: true },
  { name: 'HTML5', icon: 'html', accent: false },
  { name: 'CSS3', icon: 'css', accent: false },
]

export const experience = [
  {
    date: 'Ongoing',
    location: 'India',
    role: 'Front-End Engineer',
    org: 'Zero-to-One Startups',
  },
  {
    date: 'Ongoing',
    location: 'India',
    role: 'Open Source Builder',
    org: 'Sub-Agents Directory · Codejeet',
  },
  {
    date: 'Pursuing',
    location: 'India',
    role: 'B.Tech in Computer Engineering',
    org: 'University',
  },
]

export const projects = [
  {
    slug: 'sub-agents-directory',
    title: 'Sub-Agents Directory',
    kind: 'tool',
    year: '2025',
    role: 'design + build',
    status: 'shipped',
    featured: true,
    stack: ['next.js', 'typescript', 'tailwind'],
    summary:
      'Curated collection of Claude Code sub-agent prompts and MCP servers. Discover sub-agents, engineered system prompts, and custom development pipelines seamlessly.',
    image: subAgentsShot,
    liveUrl: null,
    githubUrl: 'https://github.com/adinath302',
    caseStudy: {
      problem:
        'Claude Code sub-agents and MCP servers live in blog posts, gists and long Discord threads. Finding a good one meant reading the same list three times and still not knowing what the prompt actually wires up.',
      approach: [
        'Curated one index instead of another aggregator: every sub-agent prompt and MCP server in a single browseable list.',
        'Structured each entry so the prompt, the tool it connects and the workflow it fits are all visible before you copy anything.',
        'Kept it static so browsing stays instant, there is no backend to maintain, and the directory costs nothing to keep online.',
      ],
      outcome:
        'A directory you can browse by intent, read the actual system prompt behind an entry, and take the pieces you need — without hunting through thread replies.',
    },
  },
  {
    slug: 'codejeet',
    title: 'Codejeet',
    kind: 'product',
    year: '2025',
    role: 'design + build',
    status: 'shipped',
    featured: true,
    stack: ['react', 'typescript', 'selenium', 'programmatic seo'],
    summary:
      'System Design and DSA learning platform featuring 17,000+ company-wise LeetCode questions scraped via automated Selenium drivers and rendered using programmatic SEO.',
    image: codejeetShot,
    liveUrl: null,
    githubUrl: 'https://github.com/adinath302',
    caseStudy: {
      problem:
        'Company-wise DSA practice existed as scattered spreadsheets and forum links. Studying for a specific company meant rebuilding the same list by hand every time.',
      approach: [
        'Scraped company-wise question sets with automated Selenium drivers so the catalogue stays current without manual curation.',
        'Rendered the catalogue through programmatic SEO, so every company and pattern gets its own indexable page.',
        'Designed the study loop first — question, pattern, company, next step — instead of a wall of links.',
      ],
      outcome:
        'A learning platform covering 17,000+ questions across companies, usable as an actual study plan rather than a link dump.',
    },
  },
  {
    slug: 'papad-store',
    title: 'Papad Store',
    kind: 'storefront',
    year: '2026',
    role: 'build',
    status: 'live',
    featured: false,
    stack: ['typescript', 'vercel'],
    summary:
      'Storefront build for Shivshambho Papad — a TypeScript front end shipped and deployed on Vercel.',
    image: papadStoreShot,
    liveUrl: 'https://shivshambho-papad.vercel.app',
    githubUrl: 'https://github.com/adinath302/papad_store',
    caseStudy: null,
  },
]

export const projectFilters = [
  { key: 'all', label: 'all' },
  { key: 'featured', label: 'featured' },
  { key: 'archive', label: 'archive' },
]

export const resume = {
  title: 'resume',
  name: 'Adinath Gaware',
  role: 'Front-End Engineer',
  location: 'Mumbai / Pune, India',
  email: 'adinathgaware23072003@gmail.com',
  links: [
    { label: 'github.com/adinath302', href: 'https://github.com/adinath302' },
    { label: 'linkedin.com/in/adinath-gaware', href: 'https://linkedin.com/in/adinath-gaware-97a68225a/' },
    { label: 'x.com/Adinath302', href: 'https://x.com/Adinath302' },
  ],
  summary: [
    'Front-End Engineer working in the zero-to-one phase: defining products with founders, shipping MVPs in weeks and iterating on real user feedback.',
    'Builds fast, polished web experiences with React, Next.js and TypeScript, with an emphasis on design systems and web performance.',
  ],
  education: 'B.Tech in Computer Engineering — University (pursuing)',
}

export const notes = [
  {
    slug: 'one-theme',
    title: 'One theme is a system decision',
    date: '2026-11-18',
    readingTime: '3 min read',
    excerpt:
      'Deleting the light theme removed a class of bugs, not just a toggle.',
    body: [
      {
        type: 'p',
        text: 'This site used to ship two palettes: a warm light theme and the black one you are reading now. Keeping both meant a second set of tokens for every surface, border, shadow and hero gradient, a context provider, a toggle in the navigation, and an inline script that ran before first paint to stop the flash of the wrong theme.',
      },
      {
        type: 'h2',
        text: 'A toggle is a rendering fork',
      },
      {
        type: 'p',
        text: 'Every one of those token pairs is a place where the two themes can disagree. One surface gets forgotten, one hover state keeps the old shadow, one gradient still assumes a light page behind it. None of that is hard to fix — it is just work that repeats forever, on every new panel.',
      },
      {
        type: 'h2',
        text: 'What replaced it',
      },
      {
        type: 'p',
        text: 'Now :root holds a single set of custom properties and every component reads from it. The provider, the toggle and the pre-paint script are gone. There is one visual answer for each question, and the page no longer shifts while it decides what to be.',
      },
    ],
  },
  {
    slug: 'font-budget',
    title: 'Two font families is a performance budget',
    date: '2026-11-24',
    readingTime: '4 min read',
    excerpt:
      'The display type sets the personality. Everything else should be invisible.',
    body: [
      {
        type: 'p',
        text: 'Doto carries the big type — the name, the section wordmarks, the metrics. IBM Plex Mono carries every label, paragraph and link. That is two network requests, two files, two fallback stacks, and it is already more than most portfolios need.',
      },
      {
        type: 'p',
        text: 'The site used to load a third family for the large reach numbers. It looked good in isolation and did nothing the other two could not do. A third family is a third request before the panels stop shifting, on every cold visit.',
      },
      {
        type: 'h2',
        text: 'The rule',
      },
      {
        type: 'p',
        text: 'A font earns its place only if it does a job the others cannot. Doto is the voice of the page. Plex Mono is the interface. Anything between them is decoration with a download cost, so the reach numbers moved to Doto and the third family left.',
      },
      {
        type: 'p',
        text: 'The remaining CSS is loaded with media="print" and flipped to all on load, so the page is readable immediately and the type swaps in when it arrives. If the fonts never arrive, it is still the same site with a different voice.',
      },
    ],
  },
  {
    slug: 'glass-on-black',
    title: 'Glass needs something behind it',
    date: '2026-12-06',
    readingTime: '5 min read',
    excerpt:
      'Backdrop blur on a pure black page just produces a slightly lighter black rectangle.',
    body: [
      {
        type: 'p',
        text: 'Backdrop blur only reads as glass when there is something to blur. On a pure #000 page, a translucent white panel is a slightly lighter black rectangle — you pay the GPU cost and get none of the depth.',
      },
      {
        type: 'p',
        text: 'The same applies to the breathing animation: it scales the panel by a fraction of a percent, which is invisible unless the panel has a light source and a surface to sit on.',
      },
      {
        type: 'h2',
        text: 'What changed',
      },
      {
        type: 'p',
        text: 'The body now carries a quiet radial lift near the top of the page — barely a colour, just enough variation for the blur to pick up. The panels that kept their blur are the two that sit over the hero photo or over that lift, where there is actually something behind them to see.',
      },
      {
        type: 'p',
        text: 'Everything else went flat: a hairline border, no blur, no glow, no breathing. It is faster on mobile and the hierarchy finally reads, because there is only one hero on each page instead of seven equal ones.',
      },
    ],
  },
]

export const reachOut = {
  kicker: 'open channels',
  intro:
    "Whether you're looking to collaborate, hire, seek advice, or simply start a conversation, choose the one that best matches your intent.",
  channels: [
    {
      index: '01',
      label: 'team channel',
      title: 'Want me on your team?',
      copy: 'For product engineering, design engineering, and fast-moving teams that need someone who can ship polished products, systems, and interfaces with equal attention to quality and speed.',
      buttons: [
        {
          label: 'email me',
          href: 'https://mail.google.com/mail/?view=cm&fs=1&to=adinathgaware23072003@gmail.com',
          external: true,
        },
        { label: 'get resume', href: '/resume', external: false },
      ],
    },
    {
      index: '02',
      label: 'growth channel',
      title: 'Want to build something?',
      copy: 'I partner with founders and startups in the zero-to-one phase — defining products, shipping MVPs in weeks, and iterating on real user feedback until it works.',
      buttons: [
        {
          label: 'email me',
          href: 'https://mail.google.com/mail/?view=cm&fs=1&to=adinathgaware23072003@gmail.com',
          external: true,
        },
      ],
    },
    {
      index: '03',
      label: 'fun channel',
      title: 'Want to say hi?',
      copy: "For collaborations, side quests, product ideas, or anything that feels like it doesn't belong in an email.",
      buttons: [
        {
          label: 'dm on X',
          href: 'https://x.com/Adinath302',
          external: true,
        },
      ],
    },
  ],
}
