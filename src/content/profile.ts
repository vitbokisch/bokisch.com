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
    'Product engineer in Prague. I ship web products for startups and build Pyreon, an open-source UI framework where components run once.',
  /** The resume's opening paragraph. */
  summary:
    'Product engineer with more than 13 years of shipping web applications, from three-person founding teams to Series C companies. Frontend-led and full-stack capable: architecture, design systems, the features themselves, and the data behind them. Creator and maintainer of Pyreon, an open-source UI framework, and of the Vitus Labs React toolkit.',
} as const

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
  { href: '#contact', label: 'Contact' },
] as const

/** The numbers under the hero. */
export const facts = [
  { value: '13+', label: 'years shipping web products' },
  { value: '10', label: 'companies, from three founders to Series C' },
  { value: '80+', label: 'packages in Pyreon, all on npm' },
  { value: '15', label: 'packages in Vitus Labs, for React' },
] as const
