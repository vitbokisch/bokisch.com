import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'
import { useRoute } from '@pyreon/router'
import { sheet } from '@pyreon/styler'

import { nav, profile } from '~/content/profile'
import { SiteTools } from '~/islands'
import { cssVars } from '~/theme/theme'
import { ANCHOR, el, focusRing, Glyph, type LinkAttrs, txt, Wrap } from '~/ui'
import { islandCss } from '~/ui/island-css'

import { Contact } from './Contact'

const Page = el.config({ name: 'Page' }).theme((t) => ({
  minHeight: '100vh',
  backgroundColor: t.color.bg,
  color: t.color.ink,
  fontFamily: t.font.sans,
  extendCss: `overflow-x: clip; -webkit-font-smoothing: antialiased; ::selection { background: ${t.color.selection}; }`,
}))

const Main = el
  .config({ name: 'Main' })
  .attrs({ tag: 'main' })
  .theme(() => ({ minWidth: 0, extendCss: 'outline: none;' }))

const SkipLink = txt
  .config({ name: 'SkipLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((t) => ({
    position: 'fixed',
    left: 16,
    top: 16,
    zIndex: 40,
    padding: 14,
    borderRadius: t.radius.control,
    backgroundColor: t.color.solid,
    color: t.color.onSolid,
    extendCss:
      '&:not(:focus) { clip-path: inset(50%); width: 1px; height: 1px; padding: 0; overflow: hidden; }',
  }))

const Header = el
  .config({ name: 'Header' })
  .attrs({ tag: 'header' })
  .theme((t) => ({
    position: 'fixed',
    zIndex: 30,
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: t.color.glass,
    // The copper line along its lower edge shows how far down the page you are.
    // Clear over the light at the top, solid once the page scrolls under it. Without support it is always solid.
    extendCss: `view-transition-name: site-header; backdrop-filter: blur(16px); @supports (animation-timeline: scroll()) { animation: header-in linear both; animation-timeline: scroll(); animation-range: 0 120px; } @media screen and (prefers-reduced-motion: no-preference) { @supports (animation-timeline: scroll()) { &::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: ${t.color.spark}; transform-origin: 0 50%; animation: grow-x linear both; animation-timeline: scroll(root); } } }`,
  }))

const Bar = Wrap.config({ name: 'HeaderBar' }).theme({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  minHeight: { xs: 60, md: 76 },
})

const Mark = txt
  .config({ name: 'Mark' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((t) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 9,
    minHeight: t.layout.tap,
    marginRight: 'auto',
    fontWeight: t.weight.bold,
    fontSize: 17,
    letterSpacing: '-.025em',
    color: t.color.strong,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    borderRadius: t.radius.small,
    focus: focusRing(t),
    // The name gives way to the links on a phone; the mark stays.
    extendCss:
      '& svg { width: 26px; height: 26px; } @media (max-width: 767.98px) { & > span:last-child { display: none; } }',
  }))

const Nav = el
  .config({ name: 'Nav' })
  .attrs({ tag: 'nav' })
  .theme(() => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: { xs: 0, md: 12 },
    gap: { xs: 0, md: 4 },
  }))

const NavLink = txt
  .config({ name: 'NavLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((t) => ({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: t.layout.tap,
    paddingLeft: { xs: 9, md: 14 },
    paddingRight: { xs: 9, md: 14 },
    fontSize: { xs: 14.5, md: 15 },
    fontWeight: t.weight.medium,
    whiteSpace: 'nowrap',
    color: t.color.mist,
    textDecoration: 'none',
    borderRadius: t.radius.small,
    transition: 'color 160ms',
    hover: { color: t.color.strong },
    focus: { ...focusRing(t), outlineOffset: '-4px' },
    // The mark has a name, so it slides to the next link when the page changes.
    extendCss: `&[aria-current] { color: ${t.color.strong}; } &[aria-current]::after { content: ''; position: absolute; left: calc(50% - 8px); bottom: 7px; width: 16px; height: 2px; border-radius: 2px; background: ${t.color.spark}; view-transition-name: nav-mark; } @media (max-width: 479.98px) { &[href='#contact'] { display: none; } } @media (max-width: 359.98px) { font-size: 13px; padding-inline: 6px; }`,
  }))

/** Pyreon's gradient for SVG. Its marks in `Glyph` point at it. */
function EmberGradient() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style="position: absolute;"
    >
      <defs>
        <linearGradient id="ember">
          <stop
            offset="0"
            stop-color="#FF1F8C"
          />
          <stop
            offset=".55"
            stop-color="#FF5E1A"
          />
          <stop
            offset="1"
            stop-color="#FFC83D"
          />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Skip link, header, main and the contact footer: every page renders in it. */
export function Shell(props: { children?: VNodeChild }) {
  sheet.injectRules([cssVars, islandCss()], 'site-tokens')
  const route = useRoute()
  const path = route().path

  const current = (href: string) => (`${path}/`.startsWith(href) ? 'page' : undefined)

  return (
    <Page>
      <EmberGradient />
      <SkipLink href="#main">Skip to content</SkipLink>
      <Header>
        <Bar>
          <Mark
            href="/"
            aria-label={`${profile.name}, home`}
          >
            <Glyph
              name="site"
              size="small"
            />
            <span>{profile.name}</span>
          </Mark>
          <Nav aria-label="Main">
            <For
              each={nav}
              by={(n) => n.href}
            >
              {(n) => (
                <NavLink
                  href={n.href}
                  aria-current={current(n.href)}
                >
                  {n.label}
                </NavLink>
              )}
            </For>
          </Nav>
          <SiteTools />
        </Bar>
      </Header>
      <Main
        id="main"
        tabIndex={-1}
      >
        {props.children}
      </Main>
      <Contact />
    </Page>
  )
}
