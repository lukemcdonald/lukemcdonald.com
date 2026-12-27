import type { EffectiveMode, ThemeMode } from './constants'

import { getStoredChoice, setStorageItem, STORAGE_KEYS } from '@/utils/storage'
import { applyThemeMode } from '@/utils/theme'

import { DEFAULT_THEME_MODE, THEME_MODES } from './constants'

export function isThemeMode(value: string): value is ThemeMode {
  return (THEME_MODES as readonly string[]).includes(value)
}

function getSystemPreference(): EffectiveMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getThemeMode(): ThemeMode {
  return getStoredChoice(STORAGE_KEYS.themeMode, THEME_MODES, DEFAULT_THEME_MODE)
}

export function getEffectiveThemeMode(mode: ThemeMode = getThemeMode()): EffectiveMode {
  if (mode === 'system') {
    return getSystemPreference()
  }

  return mode
}

export function setThemeMode(mode: ThemeMode): void {
  setStorageItem(STORAGE_KEYS.themeMode, mode)
  applyThemeMode(getEffectiveThemeMode(mode))
}

function handleSystemPreferenceChange(event: MediaQueryListEvent) {
  if (getThemeMode() === 'system') {
    applyThemeMode(event.matches ? 'dark' : 'light')
  }
}

export function watchSystemPreference(): () => void {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  mediaQuery.addEventListener('change', handleSystemPreferenceChange)

  return () => mediaQuery.removeEventListener('change', handleSystemPreferenceChange)
}
