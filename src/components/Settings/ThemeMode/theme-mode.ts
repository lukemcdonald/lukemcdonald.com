import type { SettingChange } from '../picker'

import { PALETTE_CHROME } from '@/components/CommandPalette/chrome'
import { toggleClasses } from '@/utils/toggle-classes'

import { bindPreferencePicker, bindSettingsSelect, syncPreferencePicker } from '../picker'
import { getThemeMode, isThemeMode, setThemeMode } from './utils'

export function applyThemeModeSelection(value: string): boolean {
  if (!isThemeMode(value)) {
    return false
  }

  setThemeMode(value)

  return true
}

function modePicker(root: Element) {
  return root.querySelector('[data-preference-kind="mode"]')
}

export function syncThemeMode(root: Element, highlighted = false) {
  const selected = getThemeMode()
  const picker = modePicker(root)
  const select = root.querySelector<HTMLSelectElement>('[data-settings-select="mode"]')
  const trigger = picker?.querySelector('[data-preference-trigger]') ?? picker

  if (select) {
    select.value = selected
  }

  if (picker) {
    syncPreferencePicker(picker, selected, 'Appearance')
  }

  if (trigger) {
    toggleClasses(trigger, PALETTE_CHROME.activeFill, highlighted)
  }
}

export function bindThemeMode(root: Element, options: SettingChange) {
  const picker = modePicker(root)

  if (picker) {
    bindPreferencePicker(picker, { ...options, apply: applyThemeModeSelection })
  }

  bindSettingsSelect(root, 'mode', { ...options, apply: applyThemeModeSelection })
}
