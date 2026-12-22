export interface Role {
  /** Anchor on /resume. */
  id: string
  company: string
  href?: string
  title: string
  start: number
  /** `null` means the role is current. */
  end: number | null
  contract?: boolean
  /** What the company is, in one line. */
  about: string
  /** The single most useful sentence about the work. */
  headline: string
  points: readonly string[]
}

/** Open-source work, listed first on the resume. */
export const openSourceRoles: readonly Role[] = [
  {
    id: 'pyreon',
    company: 'Pyreon',
    href: 'https://pyreon.dev',
    title: 'Creator and maintainer',
    start: 2025,
    end: null,
    about: 'Open-source, signal-based UI framework in TypeScript. MIT licensed, pre-1.0.',
    headline: 'Designed and built a full-stack UI framework where components run once.',
    points: [
      'Designed the reactivity model and the compiler: each signal is wired to the exact DOM node that reads it, so there is no virtual DOM and no re-render',
      'Built a Rust compiler backend with a JavaScript fallback; fuzz tests hold both to byte-identical output',
      'Published more than 80 packages, from the router and the full-stack framework to forms, tables, charts and documents',
      'Added an experimental target that compiles the same TSX to SwiftUI and Jetpack Compose',
      'Made it checkable for AI assistants: an MCP server, a linter and reactivity hints in the editor',
      'Keep a public benchmark record that lists losses and withdrawn claims next to the wins',
    ],
  },
  {
    id: 'vitus-labs',
    company: 'Vitus Labs',
    href: 'https://vitus-labs.com',
    title: 'Creator and maintainer',
    start: 2018,
    end: null,
    about: 'Open-source React libraries for building design systems, plus shared build tooling.',
    headline: 'Built React styling and tooling libraries that run production design systems.',
    points: [
      'Created rocketstyle, a multi-dimensional styling system: sizes, variants and states compose instead of multiplying',
      'Wrote a 7 KB CSS-in-JS engine for React 19 with the styled-components API',
      'Built shared TypeScript, Rolldown, Vitest and Storybook setups that remove monorepo configuration work',
    ],
  },
]

export const roles: readonly Role[] = [
  {
    id: 'exaforce',
    company: 'Exaforce',
    href: 'https://www.exaforce.com/',
    title: 'Senior Product Engineer',
    start: 2024,
    end: 2025,
    contract: true,
    about: 'US security startup building an AI-driven operations platform. Raised a $75M Series A.',
    headline: 'Built the core analytics and worked directly with the CEO on what to ship next.',
    points: [
      'Built core analytics features and decided priorities directly with the CEO',
      'Tuned SQL on a custom data layer to keep dashboards fast on real-time data',
      'Built a customised frontend on Superset, React, TypeScript, Redux, Vite, TanStack Query and Table, and Emotion',
      'Implemented a system that creates dashboards from YAML',
    ],
  },
  {
    id: 'bootiq',
    company: 'BOOTIQ',
    href: 'https://bootiq.io/',
    title: 'Tech Lead and Consultant',
    start: 2023,
    end: 2023,
    contract: true,
    about: 'Prague software house, part of BiQ Group.',
    headline: 'Set the technical direction for more than 20 client projects.',
    points: [
      'Wrote technical analyses and architecture recommendations for more than 20 client projects',
      'Worked with clients directly on business-critical technical problems',
      'Supported sales with technical strategy for deal proposals',
      'Designed web architectures and development workflows for new projects',
      'Resolved critical production issues, and assessed teams and planned their growth',
    ],
  },
  {
    id: 'kindred',
    company: 'KINDRED.',
    title: 'Engineering Team and Tech Lead',
    start: 2021,
    end: 2022,
    contract: true,
    about:
      'Agency delivering custom software for large clients, with more than 100 projects running at once.',
    headline: 'Led teams building everything from MVPs to production systems.',
    points: [
      'Led teams building everything from MVPs to production systems',
      'Ran technical feasibility assessments and project estimates',
      'Designed web architectures and improved development workflows',
      'Unblocked the team and removed technical barriers',
    ],
  },
  {
    id: 'invity',
    company: 'Invity.io',
    href: 'https://invity.io/',
    title: 'Product Manager, Coinmap',
    start: 2021,
    end: 2021,
    contract: true,
    about:
      'Crypto company started by SatoshiLabs, the makers of Trezor. Coinmap maps places that accept crypto.',
    headline: 'Ran the analysis that led to closing the product, and recommended it.',
    points: [
      'Ran market research and competitive analysis for Coinmap, the crypto location platform',
      'Designed business model options and strategic roadmaps for the C-level',
      'Identified the critical risks and how to reduce them',
      'Recommended closing the product after analysing the market and our own capabilities, which led to a strategic pivot',
    ],
  },
  {
    id: 'cinnamon',
    company: 'Cinnamon',
    title: 'Founding Product Engineer',
    start: 2019,
    end: 2021,
    contract: true,
    about: 'Social video platform that paid creators in crypto, in real time.',
    headline: 'Founding engineer: took the platform from an empty repository to production.',
    points: [
      'Took the product from zero to production as founding engineer',
      'Designed the monorepo, its documentation and its CI/CD',
      'Designed and built the UI library on atomic design patterns',
      'Led feature development and coordinated external agencies',
    ],
  },
  {
    id: 'mews',
    company: 'Mews',
    href: 'https://www.mews.com/',
    title: 'Senior Frontend Engineer',
    start: 2019,
    end: 2019,
    contract: true,
    about: 'Cloud software for running hotels, founded in Prague.',
    headline: 'Designed and built messaging between hotels and guests, prototype to production.',
    points: [
      'Designed and built instant messaging between hotels and guests, from prototype to production',
      'Built features for the platform that connects hoteliers with their customers',
      'Contributed to the shared UI library and platform packages',
      'Reduced technical debt, set code standards with the frontend team and mentored junior engineers',
    ],
  },
  {
    id: 'samba',
    company: 'Samba.ai',
    href: 'https://www.samba.ai/',
    title: 'Lead Frontend Engineer',
    start: 2018,
    end: 2019,
    contract: true,
    about: 'AI marketing automation for e-commerce, based in Prague.',
    headline: 'Led the frontend and designed two new products from the ground up.',
    points: [
      'Led a frontend team of two and designed new products from the ground up',
      'Chose the frontend architecture, stack and workflows for those products',
      'Hired and mentored engineers',
      'Built features and fixed bugs in two B2B products (React and AngularJS) and in internal systems',
    ],
  },
  {
    id: 'spendee',
    company: 'Spendee',
    href: 'https://www.spendee.com/',
    title: 'Lead Frontend Engineer',
    start: 2016,
    end: 2018,
    contract: true,
    about: 'Personal finance and budgeting app, made in Prague.',
    headline: 'Led a team of three through a complete rebuild of the web app.',
    points: [
      'Led a frontend team of three through a complete redesign of the web app',
      'Made the case for a modern stack to the C-level, then carried it out',
      'Built the new responsive web application from scratch in a new repository',
      'Hired engineers and set the team’s stack, practices and workflows',
    ],
  },
  {
    id: 'strv',
    company: 'STRV',
    href: 'https://www.strv.com/',
    title: 'Frontend Engineer',
    start: 2015,
    end: 2016,
    contract: true,
    about: 'Software design and engineering studio, Prague and Los Angeles.',
    headline: 'Built ride-sharing and investment products for US startups.',
    points: [
      'Built full web applications for US startups, including ride-sharing and investment platforms',
      'Worked across several teams on fast-moving projects',
      'Set frontend code standards and best practices',
      'Early adopter of React, Redux, Webpack and CSS Modules',
    ],
  },
  {
    id: 'ibm',
    company: 'IBM University Technology Center',
    title: 'BPM Developer and Consultant',
    start: 2012,
    end: 2014,
    about: 'IBM’s centre at the Czech Technical University in Prague.',
    headline: 'Designed and built business process applications on IBM BPM.',
    points: [
      'Full-stack developer and designer for IBM BPM solutions',
      'Led UX, design and frontend development of a BPMN web application',
      'Created the company’s visual identity, brand standards and presentations',
    ],
  },
]

export const education = [
  {
    school: 'Beihang University, Beijing',
    field: 'Economics and Management, exchange',
    years: '2016',
  },
  {
    school: 'Ghent University',
    field: 'Economics and Business Administration, Erasmus',
    years: '2013–2014',
  },
  {
    school: 'Czech Technical University in Prague',
    field: 'Economics and Management of Electrical Engineering, master’s programme',
    years: '2013–2016',
  },
  {
    school: 'Czech Technical University in Prague',
    field: 'Software Technology and Management, bachelor’s programme',
    years: '2009–2013',
  },
] as const

export const skills = [
  { label: 'Languages and runtimes', items: ['TypeScript', 'JavaScript', 'SQL', 'Node.js', 'Bun'] },
  {
    label: 'Interfaces',
    items: [
      'Pyreon',
      'React',
      'Next.js',
      'TanStack',
      'Zustand',
      'Tailwind CSS',
      'shadcn/ui',
      'CSS-in-JS',
      'Design systems',
      'Figma',
    ],
  },
  { label: 'Data and APIs', items: ['PostgreSQL', 'Prisma', 'tRPC', 'GraphQL', 'Zod'] },
  {
    label: 'Tooling and tests',
    items: ['Vite', 'Turborepo', 'Biome', 'Vitest', 'Testing Library', 'Playwright'],
  },
  { label: 'Delivery', items: ['GitHub Actions', 'Docker', 'Vercel', 'Claude Code'] },
] as const

export const languages = [
  { name: 'Czech', level: 'native' },
  { name: 'English', level: 'professional' },
  { name: 'German', level: 'elementary' },
  { name: 'Dutch', level: 'elementary' },
] as const

export const yearsOf = (r: Pick<Role, 'start' | 'end'>): string =>
  r.end === null ? `${r.start}–now` : r.start === r.end ? String(r.start) : `${r.start}–${r.end}`
