import type { ThemeColor } from './constants'

import { getStoredChoice, setStorageItem, STORAGE_KEYS } from '@/utils/storage'
import { applyThemeColor } from '@/utils/theme'

import { DEFAULT_THEME_COLOR, THEME_COLORS } from './constants'

export function isThemeColor(value: string): value is ThemeColor {
  return (THEME_COLORS as readonly string[]).includes(value)
}

export function getThemeColor(): ThemeColor {
  return getStoredChoice(STORAGE_KEYS.themeColor, THEME_COLORS, DEFAULT_THEME_COLOR)
}

export function setThemeColor(color: ThemeColor): void {
  setStorageItem(STORAGE_KEYS.themeColor, color)
  applyThemeColor(color)
}
