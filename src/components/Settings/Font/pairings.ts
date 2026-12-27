type FontSourceFamily = {
  cssVariable: string
  fallbacks: string[]
  name: string
  weights: (number | string)[]
}

type HeadingFace = FontSourceFamily & {
  weight: string
}

type FontPairingConfig = {
  body: FontSourceFamily
  heading: HeadingFace
  id: string
  label: string
  nav: FontSourceFamily
}

const FONT_FAMILIES = {
  fredoka: {
    cssVariable: '--font-fredoka',
    fallbacks: ['sans-serif'],
    name: 'Fredoka',
    weights: ['300 700'],
  },
  ibmPlexSans: {
    cssVariable: '--font-ibm-plex-sans',
    fallbacks: ['sans-serif'],
    name: 'IBM Plex Sans',
    weights: ['100 700'],
  },
  lora: {
    cssVariable: '--font-lora',
    fallbacks: ['serif'],
    name: 'Lora',
    weights: ['400 700'],
  },
  nunito: {
    cssVariable: '--font-nunito',
    fallbacks: ['sans-serif'],
    name: 'Nunito',
    weights: ['200 900'],
  },
  sourceSans3: {
    cssVariable: '--font-source-sans-3',
    fallbacks: ['sans-serif'],
    name: 'Source Sans 3',
    weights: ['200 900'],
  },
  spaceGrotesk: {
    cssVariable: '--font-space-grotesk',
    fallbacks: ['sans-serif'],
    name: 'Space Grotesk',
    weights: ['300 700'],
  },
} as const satisfies Record<string, FontSourceFamily>

/** Add or swap a pairing here; Astro Fonts and generated CSS read this list. */
export const FONT_PAIRING_CONFIGS = [
  {
    body: FONT_FAMILIES.ibmPlexSans,
    heading: {
      ...FONT_FAMILIES.spaceGrotesk,
      weight: '700',
    },
    id: 'work',
    label: 'Work',
    nav: FONT_FAMILIES.ibmPlexSans,
  },
  {
    body: FONT_FAMILIES.nunito,
    heading: {
      ...FONT_FAMILIES.fredoka,
      weight: '700',
    },
    id: 'play',
    label: 'Play',
    nav: FONT_FAMILIES.nunito,
  },
  {
    body: FONT_FAMILIES.sourceSans3,
    heading: {
      ...FONT_FAMILIES.lora,
      weight: '700',
    },
    id: 'live',
    label: 'Live',
    nav: FONT_FAMILIES.sourceSans3,
  },
] as const satisfies readonly FontPairingConfig[]

export const FONT_PAIRING_CSS_SCRIPT_ID = 'font-pairing-css'

export const FONT_PAIRINGS = FONT_PAIRING_CONFIGS.map((pairing) => pairing.id)

export type SelectableFontPairing = (typeof FONT_PAIRING_CONFIGS)[number]['id']

export const FONT_SOURCE_FAMILIES = Object.values(FONT_FAMILIES)

export function fontPairingFacesCss(familyCss: (cssVariable: string) => string) {
  return Object.fromEntries(
    FONT_PAIRING_CONFIGS.map((pairing) => [
      pairing.id,
      pairingFamilyCssVariables(pairing).map(familyCss).join(''),
    ])
  )
}

function pairingFamilyCssVariables(pairing: FontPairingConfig) {
  return [
    ...new Set([pairing.body.cssVariable, pairing.heading.cssVariable, pairing.nav.cssVariable]),
  ].toSorted()
}

function fontPreviewCss() {
  return FONT_PAIRING_CONFIGS.map(({ heading, id }) => {
    return `[data-preference-options]:popover-open [data-font-preview='${id}'] { font-family: var(${heading.cssVariable}); font-weight: ${heading.weight}; }`
  }).join('\n')
}

export function fontPairingCss() {
  const documentCss = FONT_PAIRING_CONFIGS.map((pairing) => {
    const body = `var(${pairing.body.cssVariable})`
    const heading = `var(${pairing.heading.cssVariable})`
    const nav = `var(${pairing.nav.cssVariable})`

    return [
      `[data-font='${pairing.id}'] { --default-font-family: ${body}; --font-heading: ${heading}; --font-mono: ${nav}; --font-sans: ${body}; --font-ui: ${nav}; }`,
      `[data-font='${pairing.id}'] :is(h1, h2, h3, h4, h5, h6) { font-weight: ${pairing.heading.weight}; }`,
    ].join('\n')
  }).join('\n')

  return `${documentCss}\n${fontPreviewCss()}`
}
