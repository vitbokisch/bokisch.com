import { ANCHOR, focusRing, type LinkAttrs, txt } from './base'

/** Display type. `size` picks a whole text style from the theme. */
export const Heading = txt
  .config({ name: 'Heading' })
  .attrs({ tag: 'h2' })
  .theme((t) => ({
    margin: 0,
    fontFamily: t.font.sans,
    fontWeight: t.weight.medium,
    color: t.color.strong,
    extendCss: 'text-wrap: balance;',
  }))
  .sizes((t) => ({
    page: t.text.page,
    section: t.text.section,
    title: t.text.title,
    card: t.text.card,
  }))

/** The half of a headline that steps back. */
export const Quiet = txt
  .config({ name: 'Quiet' })
  .attrs({ tag: 'span' })
  .theme((t) => ({ color: t.color.fog }))
  .variants((t) => ({
    /** Brushed platinum. For one large line on a page. */
    metal: {
      backgroundImage: `${t.effect.glint}, ${t.effect.metal}`,
      extendCss:
        'background-size: 250% 100%, 100% 100%; background-position: 0 0, 0 0; background-repeat: no-repeat; animation: glint 1.6s 700ms cubic-bezier(.4, 0, .2, 1) backwards; background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding-bottom: .12em; @media (forced-colors: active) { -webkit-text-fill-color: currentColor; background: none; }',
    },
  }))

/** Running text. */
export const Copy = txt
  .config({ name: 'Copy' })
  .attrs({ tag: 'p' })
  .theme((t) => ({
    margin: 0,
    fontFamily: t.font.sans,
    ...t.text.body,
    extendCss: 'text-wrap: pretty;',
  }))
  .sizes((t) => ({
    lede: { ...t.text.lede, maxWidth: 640 },
    body: t.text.body,
    small: t.text.small,
    caption: t.text.caption,
  }))
  .states((t) => ({
    strong: { color: t.color.strong, fontWeight: t.weight.medium },
    mist: { color: t.color.mist },
    fog: { color: t.color.fog },
  }))
  .multiple({ wide: { maxWidth: 760 } })
  .variants((t) => ({
    /** Dates, versions, file names: things a machine wrote. */
    mono: { fontFamily: t.font.mono, fontSize: 13, letterSpacing: '0' },
  }))

/** An anchor that reads as a link: always underlined, in the surrounding colour. */
export const TextLink = txt
  .config({ name: 'TextLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((t) => ({
    color: 'inherit',
    fontWeight: t.weight.medium,
    textDecoration: 'underline',
    borderRadius: 3,
    hover: { color: t.color.accent },
    focus: focusRing(t),
    extendCss: `text-decoration-thickness: 1px; text-decoration-color: ${t.color.lineStrong}; text-underline-offset: .28em; transition: color 160ms, text-decoration-color 160ms; &:hover { text-decoration-color: currentColor; }`,
  }))
