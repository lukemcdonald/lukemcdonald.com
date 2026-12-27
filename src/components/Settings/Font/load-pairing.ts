import { FONT_PAIRING_CSS_SCRIPT_ID, FONT_PAIRINGS } from './pairings'

export function buildFontPairingStyleId(pairing: string) {
  return `font-pairing-${pairing}`
}

export function loadAllFontPairings() {
  const cssByPairing = readPairingFontCss()

  for (const pairing of FONT_PAIRINGS) {
    injectFontPairingCss(pairing, cssByPairing[pairing] ?? '')
  }
}

export function loadFontPairing(pairing: string) {
  injectFontPairingCss(pairing, readPairingFontCss()[pairing] ?? '')
}

function injectFontPairingCss(pairing: string, css: string) {
  const id = buildFontPairingStyleId(pairing)

  if (!css || document.querySelector(`#${id}`)) {
    return
  }

  const style = document.createElement('style')

  style.id = id
  style.textContent = css
  document.head.append(style)
}

function readPairingFontCss(): Record<string, string> {
  const node = document.querySelector(`#${FONT_PAIRING_CSS_SCRIPT_ID}`)

  return JSON.parse(node?.textContent || '{}')
}
