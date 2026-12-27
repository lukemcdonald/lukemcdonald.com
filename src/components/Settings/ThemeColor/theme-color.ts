import type { SettingChange } from '../picker'

import { PALETTE_CHROME } from '@/components/CommandPalette/chrome'
import { toggleClasses } from '@/utils/toggle-classes'

import { bindSettingsSelect } from '../picker'
import { getThemeColor, isThemeColor, setThemeColor } from './utils'

export function applyThemeColorSelection(value: string): boolean {
  if (!isThemeColor(value)) {
    return false
  }

  setThemeColor(value)

  return true
}

export function syncThemeColor(root: Element, highlightedColor?: string) {
  const selected = getThemeColor()
  const select = root.querySelector<HTMLSelectElement>('[data-settings-select="color"]')

  if (select) {
    select.value = selected
  }

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-theme-swatch]')) {
    const color = button.dataset.theme
    const isSelected = color === selected
    const isHighlighted = color === highlightedColor

    button.setAttribute('aria-pressed', isSelected ? 'true' : 'false')
    button.querySelector('[data-theme-check]')?.classList.toggle('hidden', !isSelected)
    button.querySelector('[data-theme-check]')?.classList.toggle('flex', isSelected)
    toggleClasses(button, PALETTE_CHROME.swatchRing, isSelected || isHighlighted)
    toggleClasses(button, PALETTE_CHROME.hoverFill, !isSelected && !isHighlighted)
  }
}

export function bindThemeColor(root: Element, options: SettingChange) {
  const { onChange, signal } = options

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-theme-swatch]')) {
    button.addEventListener(
      'click',
      () => {
        const color = button.dataset.theme

        if (!color || !applyThemeColorSelection(color)) {
          return
        }

        onChange()
      },
      { signal }
    )
    button.addEventListener(
      'focus',
      () => {
        button.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      },
      { signal }
    )
  }

  bindSettingsSelect(root, 'color', { ...options, apply: applyThemeColorSelection })
}
