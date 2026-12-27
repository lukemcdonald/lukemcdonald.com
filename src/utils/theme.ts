import type { ThemeColor } from '@/components/Settings/ThemeColor/constants'
import type { EffectiveMode } from '@/components/Settings/ThemeMode/constants'

export function applyThemeColor(color: ThemeColor): void {
  const html = document.documentElement

  if (color === 'default') {
    delete html.dataset.theme
  } else {
    html.dataset.theme = color
  }
}

export function applyThemeMode(mode: EffectiveMode): void {
  document.documentElement.classList.toggle('dark', mode === 'dark')
}
