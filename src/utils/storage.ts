export const STORAGE_KEYS = {
  easterEggFound: 'easter-eggs:found',
  easterEggPrefix: 'easter-egg:',
  font: 'font-pairing',
  glass: 'glass-level',
  resumeMcpWidget: 'resume-mcp-widget',
  sound: 'sound-enabled',
  themeColor: 'theme-color',
  themeMode: 'theme-mode',
} as const

/** Returns null when storage is missing or blocked. */
export function getStorageItem(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Returns the fallback when nothing valid is stored. */
export function getStoredChoice<T extends string>(
  key: string,
  choices: readonly T[],
  fallback: T
): T {
  const stored = getStorageItem(key)

  return choices.find((choice) => choice === stored) ?? fallback
}

export function getStorageKeys(): string[] {
  try {
    return Object.keys(localStorage)
  } catch {
    return []
  }
}

/** No-ops when storage is missing or blocked. */
export function removeStorageItem(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Storage is unavailable or blocked
  }
}

/** No-ops when storage is missing or blocked. */
export function setStorageItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage is unavailable or blocked
  }
}
