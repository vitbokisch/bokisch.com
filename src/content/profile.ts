/** Who the site is about. The pages, the JSON-LD, the vCard and every resume format read from here. */
export const SITE = 'https://bokisch.com'

export const profile = {
  name: 'Vít Bokisch',
  role: 'Product engineer, creator of Pyreon',
  location: 'Prague, Czechia',
  email: 'vit@bokisch.cz',
  site: 'bokisch.com',
  /** One sentence for search results and share cards. */
  description:
    'Product engineer for hire in Prague. I ship web products, have led teams, work with AI agents every day, and created Pyreon, an open-source UI framework.',
  /** The resume's opening paragraph. */
  summary:
    'I deliver what the company needs, and fix problems before they happen. I have shipped web products for more than 13 years and led teams of up to about ten people. Today I direct several AI agents at once.',
} as const

/** Opens a message to me that already has a subject. */
export const hireHref = `mailto:${profile.email}?subject=${encodeURIComponent('A project for you')}`

/** What companies can hire me for, each with the job that backs it up. */
export const services: readonly { title: string; text: string }[] = [
  {
    title: 'Build it from zero',
    text: 'From an empty repository to a product in production. I did that at Cinnamon, as founding engineer.',
  },
  {
    title: 'Rebuild what slows you down',
    text: 'I led the complete rebuild of Spendee’s web app, after making the case for it to the management.',
  },
  {
    title: 'Deliver what you need',
    text: 'I act on my own initiative and fix problems before they happen. When a team needed a lead I was that too, for about ten people at BOOTIQ.',
  },
  {
    title: 'Put AI agents to work',
    text: 'Rules, tests and checks that let coding agents work safely on your codebase. It’s how I work every day.',
  },
]

export type SocialId = 'github' | 'linkedin' | 'x'

export const socials: readonly { id: SocialId; label: string; handle: string; href: string }[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/vitbokisch',
    href: 'https://github.com/vitbokisch',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/vitbokisch',
    href: 'https://www.linkedin.com/in/vitbokisch/',
  },
  { id: 'x', label: 'X', handle: 'x.com/vitbokisch', href: 'https://x.com/vitbokisch' },
]

export const nav = [
  { href: '/open-source/', label: 'Open source' },
  { href: '/blog/', label: 'Writing' },
  { href: '/resume/', label: 'Resume' },
  { href: '#contact', label: 'Hire me' },
] as const

/** The numbers under the hero. */
export const facts = [
  { value: '13+', label: 'years shipping web products' },
  { value: '11', label: 'companies, from three founders to listed ones' },
  { value: '80+', label: 'packages in Pyreon, all on npm' },
  { value: '5,000+', label: 'pull requests on GitHub in 2026' },
] as const
