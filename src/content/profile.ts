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
    'Product engineer for hire in Prague. I’ve built web products for more than 13 years, and I make Pyreon, an open-source UI framework.',
  /** The resume's opening paragraph. */
  summary:
    'I’ve built web products for over 13 years and led teams of up to about ten people. I work out what’s needed, build it, and fix problems before they happen. I use AI agents every day. I also consult from time to time: I improve processes, help teams get better, and rescue projects.',
} as const

/** Opens a message to me that already has a subject. */
export const hireHref = `mailto:${profile.email}?subject=${encodeURIComponent('A project for you')}`

/** What companies can hire me for. */
export const services: readonly { title: string; text: string }[] = [
  {
    title: 'Start a new product',
    text: 'I was the founding engineer at Cinnamon and took the product from an empty repository to production.',
  },
  {
    title: 'Rebuild an old one',
    text: 'At Spendee I convinced the management that the web app needed a rebuild, and then led the team that did it.',
  },
  {
    title: 'Rescue a project',
    text: 'When a project is in trouble, I find out what went wrong and help the team get it finished.',
  },
  {
    title: 'Improve how a team works',
    text: 'I check the processes and the skills in the team, and help improve both. Today that includes working with AI agents.',
  },
  {
    title: 'Work alone or lead a team',
    text: 'I don’t need much managing. If I see that something is about to break, I fix it. At BOOTIQ I also led about ten people.',
  },
  {
    title: 'Set up AI coding agents',
    text: 'I use them every day. I can set up the rules, tests and checks that your team needs to use them safely.',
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
  { value: '11', label: 'companies, from three-person startups to listed ones' },
  { value: '80+', label: 'packages in Pyreon, all on npm' },
  { value: '10,500+', label: 'changes merged on GitHub in 2026' },
] as const
