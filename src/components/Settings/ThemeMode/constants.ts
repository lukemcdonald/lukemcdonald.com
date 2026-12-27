export const THEME_MODES = ['light', 'dark', 'system'] as const

export type ThemeMode = (typeof THEME_MODES)[number]

export type EffectiveMode = Exclude<ThemeMode, 'system'>

export const DEFAULT_THEME_MODE: ThemeMode = 'system'

export const MODE_LABELS: Record<ThemeMode, string> = {
  dark: 'Dark',
  light: 'Light',
  system: 'System',
}
