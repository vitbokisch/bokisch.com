// pyreon-lint-disable-file pyreon/no-window-in-ssr -- runs only from a click or key press, never on the server
import { createCommands, createPalette } from '@pyreon/command'
import { CommandPalette } from '@pyreon/command/components'

import '@pyreon/command/style.css'
import { toggleTheme } from '@pyreon/zero/theme'

import { profile, socials } from '~/content/profile'
import { RESUME_BASE, resumeFiles } from '~/resume/files'

import { copyText } from './copy'

const go = (href: string) => () => {
  location.href = href
}

const commands = createCommands({
  groups: [
    { id: 'pages', title: 'Go to' },
    { id: 'contact', title: 'Get in touch' },
    { id: 'resume', title: 'Resume' },
    { id: 'site', title: 'This site' },
  ],
})

commands.register([
  { id: 'home', title: 'Home', group: 'pages', run: go('/') },
  {
    id: 'open-source',
    title: 'Open source',
    group: 'pages',
    keywords: ['pyreon', 'vitus labs', 'projects'],
    run: go('/open-source/'),
  },
  {
    id: 'writing',
    title: 'Writing',
    group: 'pages',
    keywords: ['blog', 'posts', 'articles'],
    run: go('/blog/'),
  },
  {
    id: 'resume',
    title: 'Resume',
    group: 'pages',
    keywords: ['cv', 'experience', 'work'],
    run: go('/resume/'),
  },
  {
    id: 'copy-email',
    title: 'Copy email address',
    subtitle: profile.email,
    group: 'contact',
    run: () => copyText(profile.email, 'Email address copied'),
  },
  {
    id: 'email',
    title: 'Write an email',
    group: 'contact',
    keywords: ['contact', 'hire'],
    run: go(`mailto:${profile.email}`),
  },
  ...socials.map((s) => ({
    id: s.id,
    title: s.label,
    subtitle: s.handle,
    group: 'contact',
    run: go(s.href),
  })),
  ...resumeFiles.map((f) => ({
    id: `resume-${f.ext}`,
    title: `Download resume as ${f.label}`,
    group: 'resume',
    keywords: ['cv', f.ext],
    run: () => {
      const a = document.createElement('a')
      a.href = `${RESUME_BASE}.${f.ext}`
      a.download = ''
      a.click()
    },
  })),
  {
    id: 'theme',
    title: 'Switch between light and dark',
    group: 'site',
    keywords: ['theme', 'mode'],
    run: toggleTheme,
  },
  {
    id: 'source',
    title: 'View the source of this site',
    group: 'site',
    keywords: ['github', 'code'],
    run: go('https://github.com/vitbokisch/bokisch.com'),
  },
  { id: 'feed', title: 'RSS feed', group: 'site', run: go('/blog/rss.xml') },
])

/** The header binds ⌘K itself (it has to load this module first), so the palette binds nothing. */
export const palette = createPalette({
  commands,
  hotkey: false,
  emptyQuery: 'groups',
  placeholder: 'Search pages, downloads and links',
})

export default function Palette() {
  return <CommandPalette palette={palette} />
}
