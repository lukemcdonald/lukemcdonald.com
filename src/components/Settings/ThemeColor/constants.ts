export const THEME_COLORS = ['default', 'blue', 'emerald', 'orange', 'purple', 'yellow'] as const

export type ThemeColor = (typeof THEME_COLORS)[number]

export const DEFAULT_THEME_COLOR: ThemeColor = 'default'

export const THEME_LABELS: Record<ThemeColor, string> = {
  blue: 'Blue',
  default: 'Default',
  emerald: 'Emerald',
  orange: 'Orange',
  purple: 'Purple',
  yellow: 'Yellow',
}
