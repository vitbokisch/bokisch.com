import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'
import { useRoute } from '@pyreon/router'
import { sheet } from '@pyreon/styler'

import { nav, profile, socials } from '~/content/profile'
import { PYREON_VERSION } from '~/content/projects'
import { CopyEmail, SiteTools } from '~/islands'
import { cssVars, font, layout, space } from '~/theme/tokens'
import { ANCHOR, el, focusRing, type LinkAttrs, tone, txt } from '~/ui/bases'
import { Band, Copy, Heading, Row, Stack, TextLink, Wrap } from '~/ui/kit'

const Page = el
  .config({ name: 'Page' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    minHeight: '100vh',
    backgroundColor: tone(m, 'bg'),
    color: tone(m, 'ink'),
    fontFamily: font.sans,
    extendCss: `overflow-x: clip; -webkit-font-smoothing: antialiased; ::selection { background: ${tone(m, 'selection')}; }`,
  }))

const Main = el
  .config({ name: 'Main' })
  .attrs({ tag: 'main', block: true, contentAlignX: 'block' })
  .theme(() => ({ flexGrow: 1, minWidth: 0, extendCss: 'outline: none;' }))

const SkipLink = txt
  .config({ name: 'SkipLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((_t, m) => ({
    position: 'absolute',
    left: 16,
    top: 8,
    zIndex: 20,
    padding: 12,
    backgroundColor: tone(m, 'ink'),
    color: tone(m, 'bg'),
    extendCss:
      '&:not(:focus) { clip-path: inset(50%); width: 1px; height: 1px; padding: 0; overflow: hidden; }',
  }))

const Header = el
  .config({ name: 'Header' })
  .attrs({ tag: 'header', block: true, contentAlignX: 'block' })
  .theme(() => ({ paddingTop: { xs: 14, md: 22 }, paddingBottom: { xs: 8, md: 22 } }))
  .states((_t, m) => ({ field: { backgroundColor: tone(m, 'field'), color: tone(m, 'onField') } }))

const Bar = el
  .config({ name: 'Bar' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'grid',
    alignItems: 'center',
    gridTemplateColumns: '1fr auto',
    extendCss: `@media (min-width: 768px) { grid-template-columns: 1fr auto auto; column-gap: ${space[6]}px; }`,
  }))

const Mark = txt
  .config({ name: 'Mark' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((_t, m) => ({
    fontFamily: font.display,
    fontWeight: 600,
    fontSize: 21,
    letterSpacing: '-.02em',
    color: 'inherit',
    textDecoration: 'none',
    justifySelf: 'start',
    borderRadius: 4,
    focus: focusRing(m),
    extendCss: `display: inline-flex; align-items: center; min-height: ${layout.tap}px;`,
  }))

const Nav = el
  .config({ name: 'Nav' })
  .attrs({ tag: 'nav', block: true })
  .theme(() => ({
    display: 'flex',
    flexDirection: 'row',
    gap: { xs: 0, md: 4 },
    justifyContent: { xs: 'space-between', md: 'flex-end' },
    extendCss:
      '@media (max-width: 767.98px) { grid-row: 2; grid-column: 1 / -1; margin: 0 -10px; }',
  }))

const NavLink = txt
  .config({ name: 'NavLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((_t, m) => ({
    paddingLeft: { xs: 10, md: 12 },
    paddingRight: { xs: 10, md: 12 },
    fontSize: 16,
    fontWeight: 500,
    color: 'inherit',
    textDecoration: 'none',
    borderRadius: 6,
    focus: focusRing(m),
    extendCss: `display: inline-flex; align-items: center; min-height: ${layout.tap}px; text-underline-offset: .35em; &:hover, &[aria-current] { text-decoration: underline; text-decoration-thickness: 2px; } &[aria-current] { text-decoration-color: ${tone(m, 'lamp')}; }`,
  }))

const ContactLink = txt
  .config({ name: 'ContactLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((_t, m) => ({
    fontFamily: font.display,
    fontWeight: 600,
    fontSize: 'clamp(28px, 5.6vw, 76px)',
    lineHeight: 1.05,
    letterSpacing: '-.04em',
    color: 'inherit',
    borderRadius: 4,
    extendCss: `text-decoration-thickness: .05em; text-underline-offset: .12em; &:hover { text-decoration-thickness: .09em; } &:focus-visible { outline: 3px solid ${tone(m, 'onLamp')}; outline-offset: 6px; }`,
  }))

function Contact() {
  return (
    <Band
      tag="footer"
      state="lamp"
      id="contact"
    >
      <Stack size="g8">
        <Stack size="g5">
          <Heading size="card">Tell me what you’re building.</Heading>
          <Row size="g5">
            <ContactLink href={`mailto:${profile.email}`}>{profile.email}</ContactLink>
            <CopyEmail email={profile.email} />
          </Row>
        </Stack>
        <Row
          size="g5"
          style="justify-content: space-between;"
        >
          <Row size="g5">
            <For
              each={socials}
              by={(s) => s.id}
            >
              {(s) => (
                <TextLink
                  href={s.href}
                  rel="me"
                >
                  {s.label}
                </TextLink>
              )}
            </For>
            <TextLink
              href="/vit-bokisch.vcf"
              download
            >
              Contact card
            </TextLink>
            <TextLink href="/blog/rss.xml">RSS</TextLink>
          </Row>
          <Copy size="small">
            {profile.location}. Built with{' '}
            <TextLink href="/open-source/#colophon">Pyreon {PYREON_VERSION}</TextLink>.
          </Copy>
        </Row>
      </Stack>
    </Band>
  )
}

/** Skip link, header, main and the contact footer: every page renders in it. */
export function Shell(props: { children?: VNodeChild }) {
  sheet.injectRules([cssVars], 'site-tokens')
  const route = useRoute()
  const path = route().path

  const current = (href: string) => (`${path}/`.startsWith(href) ? 'page' : undefined)

  return (
    <Page>
      <SkipLink href="#main">Skip to content</SkipLink>
      <Header state={path === '/' ? 'field' : undefined}>
        <Wrap>
          <Bar>
            <Mark
              href="/"
              aria-label={`${profile.name}, home`}
            >
              {profile.name}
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
        </Wrap>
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
