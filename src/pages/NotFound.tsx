import { usePageHead } from '~/shell/head'
import { Band, Button, Copy, Heading, Row, Stack } from '~/ui/kit'

export function NotFound() {
  usePageHead({
    path: '/404',
    title: 'Page not found',
    description: 'There is no page at this address.',
    noindex: true,
  })

  return (
    <Band size="page">
      <Stack size="g6">
        <Heading
          tag="h1"
          size="page"
        >
          There’s nothing here
        </Heading>
        <Copy
          size="lede"
          state="mist"
        >
          The address may be mistyped, or the page moved when the site was rebuilt. My work, writing
          and contact details are all one click away.
        </Copy>
        <Row size="g3">
          <Button
            state="solid"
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
        </Row>
      </Stack>
    </Band>
  )
}
