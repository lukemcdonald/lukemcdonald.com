import type { SettingChange } from '../picker'
import type { SelectableFontPairing } from './pairings'

import { getStoredChoice, removeStorageItem, setStorageItem, STORAGE_KEYS } from '@/utils/storage'

import { bindPreferencePicker, bindSettingsSelect, syncPreferencePicker } from '../picker'
import { loadAllFontPairings, loadFontPairing } from './load-pairing'
import { FONT_PAIRINGS } from './pairings'

export const DEFAULT_FONT_PAIRING = 'default'

export type FontPairing = SelectableFontPairing | typeof DEFAULT_FONT_PAIRING

function isFontPairing(value: string): value is FontPairing {
  return value === DEFAULT_FONT_PAIRING || (FONT_PAIRINGS as readonly string[]).includes(value)
}

export function getFontPairing(): FontPairing {
  return getStoredChoice<FontPairing>(STORAGE_KEYS.font, FONT_PAIRINGS, DEFAULT_FONT_PAIRING)
}

export function applyFontPairing(pairing: FontPairing): void {
  const html = document.documentElement

  if (pairing === DEFAULT_FONT_PAIRING) {
    delete html.dataset.font
    return
  }

  loadFontPairing(pairing)
  html.dataset.font = pairing
}

export function setFontPairing(pairing: FontPairing): void {
  applyFontPairing(pairing)

  if (pairing === DEFAULT_FONT_PAIRING) {
    removeStorageItem(STORAGE_KEYS.font)
    return
  }

  setStorageItem(STORAGE_KEYS.font, pairing)
}

function applyFontSelection(value: string): boolean {
  if (!isFontPairing(value)) {
    return false
  }

  setFontPairing(value)

  return true
}

export function selectFontOption(value: string): boolean {
  return applyFontSelection(getFontPairing() === value ? DEFAULT_FONT_PAIRING : value)
}

function fontPicker(root: Element) {
  return root.querySelector('[data-preference-kind="font"]')
}

export function syncFont(root: Element) {
  const selected = getFontPairing()
  const picker = fontPicker(root)
  const select = root.querySelector<HTMLSelectElement>('[data-settings-select="font"]')

  if (select) {
    select.value = selected
  }

  if (!picker) {
    return
  }

  syncPreferencePicker(picker, selected, 'Font')
}

export function bindFont(root: Element, options: SettingChange) {
  const picker = fontPicker(root)

  if (picker) {
    const panel = picker.querySelector<HTMLElement>('[data-preference-options]')

    panel?.addEventListener(
      'toggle',
      () => {
        if (panel.matches(':popover-open')) {
          loadAllFontPairings()
        }
      },
      { signal: options.signal }
    )
    bindPreferencePicker(picker, { ...options, apply: selectFontOption })
  }

  bindSettingsSelect(root, 'font', { ...options, apply: applyFontSelection })
}
