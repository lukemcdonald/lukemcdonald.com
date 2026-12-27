import type { GlassLevel } from './constants'

import { getStoredChoice, setStorageItem, STORAGE_KEYS } from '@/utils/storage'

import { DEFAULT_GLASS_LEVEL, GLASS_LEVELS } from './constants'

export function isGlassLevel(value: string): value is GlassLevel {
  return (GLASS_LEVELS as readonly string[]).includes(value)
}

export function getGlassLevel(): GlassLevel {
  return getStoredChoice(STORAGE_KEYS.glass, GLASS_LEVELS, DEFAULT_GLASS_LEVEL)
}

export function applyGlassLevel(level: GlassLevel): void {
  document.documentElement.dataset.glass = level
}

export function setGlassLevel(level: GlassLevel): void {
  applyGlassLevel(level)
  setStorageItem(STORAGE_KEYS.glass, level)
}
