export interface Role {
  /** Anchor on /resume. */
  id: string
  company: string
  href?: string
  title: string
  start: number
  /** `null` means the role is current. */
  end: number | null
  terms?: 'contract' | 'employee'
  /** What the company is, in one line. */
  about: string
  /** The single most useful sentence about the work. */
  headline: string
  points: readonly string[]
  /** The role in the one-page downloads: what it was and what came of it. Without one, they only name it. */
  brief?: string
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
    about:
      'Open-source, signal-based UI framework in TypeScript. MIT licensed, pre-1.0, with iOS and Android still experimental.',
    headline:
      'Designed and built a full-stack UI framework with one codebase for web, iOS and Android.',
    brief:
      'UI framework with one codebase for web, iOS and Android, a compiler in Rust and 80+ packages. Pre-1.0, mobile is experimental.',
    points: [
      'Built a compiler that turns the same TSX into HTML, SwiftUI and Jetpack Compose. The iOS and Android output is experimental',
      'Designed the reactivity model, where a component runs once. A signal updates the exact DOM node that uses it, without a virtual DOM',
      'Built a Rust compiler backend with a JavaScript fallback; fuzz tests hold both to byte-identical output',
      'Published more than 80 packages, from the router and the full-stack framework to forms, tables, charts and documents',
      'Built a linter, hints for the editor, and an MCP server that lets AI assistants check their code',
      'Publish the benchmarks, including the ones Pyreon loses',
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
    brief:
      'React libraries for design systems: rocketstyle for variants that combine, and a 7 KB CSS-in-JS engine for React 19.',
    points: [
      'Created rocketstyle, where sizes, states and variants are defined separately and then combined',
      'Wrote a 7 KB CSS-in-JS engine for React 19 with the styled-components API',
      'Built shared TypeScript, Rolldown, Vitest and Storybook setups that remove monorepo configuration work',
    ],
  },
]

export const roles: readonly Role[] = [
  {
    id: 'ubiquiti',
    company: 'Ubiquiti',
    href: 'https://www.ui.com/',
    title: 'Senior Product Engineer',
    start: 2026,
    end: null,
    terms: 'employee',
    // Revenue: the annual report for the fiscal year that ended in June 2026.
    about:
      'The US company behind UniFi: networking and security hardware for homes and businesses, managed from one interface. It’s listed in New York and had $3.3B in revenue in fiscal 2026.',
    headline: 'Connecting firmware, backend and frontend at the company behind UniFi.',
    brief:
      'The company behind UniFi networking hardware, with $3.3B in yearly revenue. I connect firmware, backend and frontend, and fix problems before they reach users.',
    points: [
      'Connect firmware, backend and frontend so that they work together',
      'Find what needs building or fixing, and get it done on my own initiative',
      'Catch problems early, before they reach users',
    ],
  },
  {
    id: 'exaforce',
    company: 'Exaforce',
    href: 'https://www.exaforce.com/',
    title: 'Senior Product Engineer',
    start: 2024,
    end: 2025,
    terms: 'contract',
    // Funding: Exaforce, 12 May 2026. The valuation is TechCrunch’s, and the company hasn’t confirmed it.
    about:
      'US security startup building an AI-driven operations platform. It has raised $200M, and TechCrunch reported a valuation of $725M in 2026.',
    headline: 'Built the core analytics and worked directly with the CEO on what to ship next.',
    brief:
      'US security startup with $200M raised. Built the core analytics, set priorities with the CEO, and kept dashboards fast on real-time data.',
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
    terms: 'contract',
    // Size: Forbes Česko, an interview with the head of BiQ Group, 27 November 2024.
    about: 'Prague software house, part of BiQ Group, which has almost 500 developers.',
    headline:
      'Led about ten people, and set the technical direction for more than 20 client projects.',
    brief:
      'Prague software house. Led about ten people, and set the technical direction for more than 20 client projects.',
    points: [
      'Led a team of about ten people, and planned its growth',
      'Wrote technical analyses and architecture recommendations for more than 20 client projects',
      'Worked directly with clients on their critical technical problems',
      'Helped sales with the technical side of proposals',
      'Designed web architectures and development workflows for new projects',
      'Fixed critical production issues',
    ],
  },
  {
    id: 'kindred',
    company: 'KINDRED.',
    title: 'Engineering Team and Tech Lead',
    start: 2021,
    end: 2022,
    terms: 'contract',
    // Owner: MediaGuru, 4 October 2018.
    about:
      'Agency owned by Publicis Groupe, delivering custom software for large clients, with more than 100 projects running at once.',
    headline: 'Led a team of about five, building everything from MVPs to production systems.',
    brief:
      'Agency with more than 100 projects at once. Led a team of about five, from MVPs to production, and ran feasibility assessments.',
    points: [
      'Led a team of about five, building everything from MVPs to production systems',
      'Ran technical feasibility assessments and project estimates',
      'Designed web architectures and improved development workflows',
      'Helped the team when they got stuck',
    ],
  },
  {
    id: 'invity',
    company: 'Invity.io',
    href: 'https://invity.io/',
    title: 'Product Manager, Coinmap',
    start: 2021,
    end: 2021,
    terms: 'contract',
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
    terms: 'contract',
    // Funding: Lupa.cz and CzechCrunch, 4 June 2020. $0.5M came in 2019 and $2M from Coil in 2020.
    about:
      'Social video platform that paid creators in crypto, in real time. It raised $2.5M from Coil and Ripple co-founder Chris Larsen, among others, and has since closed.',
    headline:
      'Founding engineer. We built the platform twice, and took it from an empty repository to production.',
    brief: 'Social video platform, $2.5M raised. We built it twice, from zero to production.',
    points: [
      'Took the product from zero to production as founding engineer, and built it twice with the team',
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
    terms: 'contract',
    // Valuation and customers: Mews, 22 January 2026.
    about:
      'Cloud software for running hotels, founded in Prague. It has 15,000 customers in 85 countries and was valued at $2.5B in 2026.',
    headline:
      'Designed and built the messaging between hotels and their guests, and contributed to platform engineering.',
    brief:
      'Cloud software for hotels, valued at $2.5B. Built messaging between hotels and guests, and contributed to platform engineering.',
    points: [
      'Designed and built instant messaging between hotels and guests, from prototype to production',
      'Built features for the platform that connects hoteliers with their customers',
      'Contributed to platform engineering, with work on the shared packages and the UI library',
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
    terms: 'contract',
    about: 'AI marketing automation for e-commerce, based in Prague.',
    headline: 'Led the frontend and designed two new products from the ground up.',
    brief:
      'AI marketing automation. Led a team of two, designed two new products from the ground up, hired and mentored engineers.',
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
    terms: 'contract',
    // Users: Spendee’s own page in the App Store, December 2026.
    about: 'Personal finance and budgeting app, made in Prague. Almost 3 million people use it.',
    headline: 'Led a team of three through a complete rebuild of the web app.',
    brief:
      'Personal finance app, almost 3M users. Convinced the C-level to modernise the stack, then led a team of three in the rebuild.',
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
    terms: 'contract',
    about: 'Software design and engineering studio, Prague and Los Angeles.',
    headline:
      'Built a ride-sharing platform similar to Uber, and an investment platform that we rewrote twice.',
    points: [
      'Built full web applications for US startups, including a ride-sharing platform similar to Uber and an investment platform',
      'Fixed the existing version of the investment platform, then rewrote it completely with the team, and later once more',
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
    exchange: true,
  },
  {
    school: 'Ghent University',
    field: 'Economics and Business Administration, Erasmus',
    years: '2013–2014',
    exchange: true,
  },
  {
    school: 'Czech Technical University in Prague',
    field: 'Economics and Management of Electrical Engineering, master’s programme',
    years: '2013–2016',
    exchange: false,
  },
  {
    school: 'Czech Technical University in Prague',
    field: 'Software Technology and Management, bachelor’s programme',
    years: '2009–2013',
    exchange: false,
  },
] as const

/** Only what I have used in real projects. */
export const skills = [
  {
    label: 'AI',
    items: ['Coding agents', 'Parallel agents', 'LLM APIs', 'MCP servers', 'Agent skills'],
  },
  {
    label: 'Leadership',
    items: ['Leading teams', 'Hiring', 'Mentoring', 'Technical direction', 'Estimates'],
  },
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'SQL', 'Rust', 'Swift', 'Kotlin'] },
  {
    label: 'Interfaces',
    items: [
      'React',
      'Pyreon',
      'Next.js',
      'React Native',
      'Expo',
      'SwiftUI',
      'Jetpack Compose',
      'TanStack',
      'Tailwind CSS',
      'CSS-in-JS',
      'Storybook',
      'Figma',
    ],
  },
  {
    label: 'Backend and data',
    items: [
      'Node.js',
      'Bun',
      'Hono',
      'PostgreSQL',
      'Apache Iceberg',
      'Redis',
      'BullMQ',
      'GraphQL',
      'tRPC',
      'OpenAPI',
      'Prisma',
    ],
  },
  {
    label: 'Tooling and delivery',
    items: [
      'Vite',
      'Rolldown',
      'Vitest',
      'Playwright',
      'GitHub Actions',
      'Docker',
      'Kubernetes',
      'AWS',
      'OpenTelemetry',
    ],
  },
] as const

/** Teams I led in earlier roles, with the job behind each point. */
export const leadership: readonly { title: string; text: string }[] = [
  {
    title: 'Team size',
    text: 'I led about ten people at BOOTIQ, three at Spendee, two at Samba.ai and about five at KINDRED.',
  },
  {
    title: 'Hiring and mentoring',
    text: 'I hired engineers at Spendee and Samba.ai, and mentored juniors at Mews.',
  },
  {
    title: 'Technical decisions',
    text: 'I chose the stack and the way of working at Spendee. At BOOTIQ I set the technical direction for more than 20 client projects.',
  },
  {
    title: 'Working with management',
    text: 'At Spendee I convinced the C-level to move to a new stack. At Exaforce I set priorities directly with the CEO.',
  },
]

/** Consulting next to my full-time work. The clients are not named. */
export const consulting: readonly { title: string; text: string }[] = [
  {
    title: 'Processes',
    text: 'I look at how a company builds its software, check what works, and improve what doesn’t.',
  },
  {
    title: 'Team skills',
    text: 'I find out what a team is good at and what it’s missing, and help it get better.',
  },
  {
    title: 'Projects in trouble',
    text: 'I find out what went wrong, and help the team get the project finished.',
  },
]

/** How I work with AI. The number is the pull requests that my GitHub profile counts for 2026. */
export const aiWork: readonly { title: string; text: string; brief: string }[] = [
  {
    title: 'Several agents at once',
    text: 'Each one gets its own copy of the repository and its own task. My GitHub profile shows more than 5,000 pull requests for 2026.',
    brief: 'Each in its own copy of the repo. 5,000+ PRs in 2026.',
  },
  {
    title: 'Checks for their mistakes',
    text: 'When an agent makes a mistake, I add a test, a rule or a hook so that it doesn’t happen again.',
    brief: 'When one makes a mistake, I add a test, a rule or a hook.',
  },
  {
    title: 'Tools for agents',
    text: 'I built an MCP server for Pyreon that checks the code an assistant writes, and a component catalogue that it can read.',
    brief: 'Pyreon’s MCP server checks the code they write.',
  },
  {
    title: 'Products that use AI',
    text: 'I also build features on top of language models, where the application controls what the model can do.',
    brief: 'I build features on language models, with strict limits.',
  },
]

/** What I use apart from my job. No names: some of these projects are private. */
export const currentWork: readonly { title: string; text: string }[] = [
  {
    title: 'Data',
    text: 'Storing and searching large amounts of events in PostgreSQL, Redis and Apache Iceberg, with dashboards on top that stay fast.',
  },
  {
    title: 'Integrations',
    text: 'Reading from AWS, Azure, Google Cloud and many smaller APIs, with queues and retries. Single sign-on for the people who use it.',
  },
  {
    title: 'Native apps',
    text: 'Swift and SwiftUI on iOS, Kotlin and Jetpack Compose on Android.',
  },
  {
    title: '3D and simulation',
    text: 'Real-time 3D with Metal and SceneKit on Apple devices and Filament on Android, and physics that gives the same result on every run.',
  },
  {
    title: 'Frameworks and tools',
    text: 'Compilers in TypeScript and Rust, design systems, linters and test tools, most of it in the open.',
  },
  {
    title: 'Running it',
    text: 'Docker, Kubernetes with Helm, GitHub Actions, and OpenTelemetry to see what a service is doing.',
  },
]

export const languages = [
  { name: 'Czech', level: 'native' },
  { name: 'English', level: 'professional' },
  { name: 'German', level: 'elementary' },
  { name: 'Dutch', level: 'elementary' },
] as const

export const yearsOf = (r: Pick<Role, 'start' | 'end'>): string =>
  r.end === null ? `${r.start}–now` : r.start === r.end ? String(r.start) : `${r.start}–${r.end}`
