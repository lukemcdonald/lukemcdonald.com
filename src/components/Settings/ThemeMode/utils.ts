import type { EffectiveMode, ThemeMode } from './types'

import { getStorageItem, setStorageItem, STORAGE_KEYS } from '@/utils/storage'
import { applyThemeMode } from '@/utils/theme'

import { DEFAULT_THEME_MODE, THEME_MODES } from './constants'

export function isThemeMode(value: string): value is ThemeMode {
  return (THEME_MODES as readonly string[]).includes(value)
}

function getSystemPreference(): EffectiveMode {
  if (typeof window === 'undefined') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredMode(): ThemeMode {
  const stored = getStorageItem(STORAGE_KEYS.themeMode)

  if (stored && isThemeMode(stored)) {
    return stored
  }

  return DEFAULT_THEME_MODE
}

function setStoredMode(mode: ThemeMode): void {
  setStorageItem(STORAGE_KEYS.themeMode, mode)
}

function getEffectiveMode(mode: ThemeMode = getStoredMode()): EffectiveMode {
  if (mode === 'system') {
    return getSystemPreference()
  }

  return mode
}

export function getThemeMode(): ThemeMode {
  return getStoredMode()
}

export function setThemeMode(mode: ThemeMode): void {
  setStoredMode(mode)
  const effectiveMode = getEffectiveMode(mode)
  applyThemeMode(effectiveMode)
}

export function getEffectiveThemeMode(): EffectiveMode {
  return getEffectiveMode()
}

function handleSystemPreferenceChange(event: MediaQueryListEvent) {
  if (getStoredMode() === 'system') {
    applyThemeMode(event.matches ? 'dark' : 'light')
  }
}

export function watchSystemPreference(): () => void {
  if (typeof window === 'undefined') {
    return () => {
      /* empty */
    }
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  mediaQuery.addEventListener('change', handleSystemPreferenceChange)

  return () => mediaQuery.removeEventListener('change', handleSystemPreferenceChange)
}
