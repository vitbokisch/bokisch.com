import { For } from '@pyreon/core'

import { hireHref, profile, socials } from '~/content/profile'
import { CopyEmail } from '~/islands'
import { Arch, Button, Cluster, Copy, el, Heading, metal, Quiet, Stack, TextLink, Wrap } from '~/ui'

const Footer = el
  .config({ name: 'Footer' })
  .attrs({ tag: 'footer', 'data-theme': 'graphite' } as Record<string, unknown>)
  .theme((t) => ({
    paddingTop: { xs: t.spacing.huge, md: 128 },
    paddingBottom: t.spacing.xl,
    position: 'relative',
    backgroundColor: t.color.bg,
    color: t.color.ink,
    extendCss: metal(t),
  }))

const Base = el.config({ name: 'FooterBase' }).theme((t) => ({
  position: 'relative',
  paddingTop: t.spacing.l,
  borderTop: '1px solid',
  borderColor: t.color.line,
}))

/** The end of every page: how to hire me. */
export function Contact() {
  return (
    <Footer id="contact">
      <Wrap>
        <Stack gap="huge">
          <Stack gap="xl">
            <Heading size="page">
              <Quiet>Need it shipped?</Quiet>
              <br />
              Hire me.
            </Heading>
            <Copy
              size="lede"
              state="mist"
            >
              Send me a few lines about the project and when you need it. If I’m not the right
              person for it, I’ll tell you.
            </Copy>
            <Cluster gap="s">
              <Button
                state="primary"
                size="large"
                href={hireHref}
              >
                {profile.email}
              </Button>
              <CopyEmail email={profile.email} />
            </Cluster>
          </Stack>
          <Base>
            <Arch size="panel" />
            <Cluster
              gap="l"
              multiple="spread"
            >
              <Cluster gap="l">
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
                <TextLink href="/design-system/">Design system</TextLink>
              </Cluster>
              <Copy
                size="small"
                state="mist"
              >
                {profile.location}. Built with{' '}
                <TextLink href="/open-source/#colophon">Pyreon</TextLink>.
              </Copy>
            </Cluster>
          </Base>
        </Stack>
      </Wrap>
    </Footer>
  )
}
