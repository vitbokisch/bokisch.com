import { For } from '@pyreon/core'

import { profile, socials } from '~/content/profile'
import { PYREON_VERSION } from '~/content/projects'
import { CopyEmail } from '~/islands'
import { Button, Cluster, Copy, el, Heading, Stack, TextLink, Wrap } from '~/ui'

const Footer = el
  .config({ name: 'Footer' })
  .attrs({ tag: 'footer', 'data-theme': 'accent' } as Record<string, unknown>)
  .theme((t) => ({
    paddingTop: { xs: t.spacing.huge, md: 128 },
    paddingBottom: t.spacing.xl,
    backgroundColor: t.color.bg,
    color: t.color.ink,
  }))

const Base = el.config({ name: 'FooterBase' }).theme((t) => ({
  paddingTop: t.spacing.l,
  borderTop: '1px solid',
  borderColor: t.color.line,
}))

/** The end of every page: how to reach me. The one place where the site's blue is a surface. */
export function Contact() {
  return (
    <Footer id="contact">
      <Wrap>
        <Stack gap="huge">
          <Stack gap="xl">
            <Heading size="page">
              Tell me what
              <br />
              you’re building.
            </Heading>
            <Cluster gap="s">
              <Button
                state="primary"
                size="large"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </Button>
              <CopyEmail email={profile.email} />
            </Cluster>
          </Stack>
          <Base>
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
              </Cluster>
              <Copy
                size="small"
                state="mist"
              >
                {profile.location}. Built with{' '}
                <TextLink href="/open-source/#colophon">Pyreon {PYREON_VERSION}</TextLink>.
              </Copy>
            </Cluster>
          </Base>
        </Stack>
      </Wrap>
    </Footer>
  )
}
