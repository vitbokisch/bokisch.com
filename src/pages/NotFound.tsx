import { usePageHead } from '~/shell/head'
import { Backdrop, Button, Cluster, Copy, Heading, Numeral, Section, Stack, Wrap } from '~/ui'

export function NotFound() {
  usePageHead({
    path: '/404',
    title: 'Page not found',
    description: 'There is no page at this address.',
    noindex: true,
  })

  return (
    <Section size="page">
      <Backdrop variant="sweep" />
      <Wrap>
        <Stack gap="l">
          <Numeral
            size="large"
            aria-hidden="true"
          >
            404
          </Numeral>
          <Heading
            tag="h1"
            size="section"
          >
            There’s nothing here
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            The address may be mistyped, or the page moved when the site was rebuilt.
          </Copy>
          <Cluster>
            <Button
              state="primary"
              href="/"
            >
              Go to the home page
            </Button>
            <Button
              state="outline"
              href="/resume/"
            >
              Read my resume
            </Button>
          </Cluster>
        </Stack>
      </Wrap>
    </Section>
  )
}
