import { bindFont, syncFont } from './Font/font'
import { bindGlass, syncGlass } from './Glass/glass'
import { bindSound, syncSound } from './Sound/sound'
import { bindThemeColor, syncThemeColor } from './ThemeColor/theme-color'
import { bindThemeMode, syncThemeMode } from './ThemeMode/theme-mode'

type BindSettingsOptions = {
  onChange?: () => void
  signal: AbortSignal
}

type SettingsHighlights = {
  color?: string
  mode?: boolean
  sound?: boolean
}

export { closeSettingsPickers, isSettingsPickerOpen } from './picker'

export function syncSettings(root: Element, highlights: SettingsHighlights = {}) {
  syncFont(root)
  syncGlass(root)
  syncSound(root, highlights.sound)
  syncThemeColor(root, highlights.color)
  syncThemeMode(root, highlights.mode)
}

export function bindSettings(
  root: Element,
  { onChange = () => syncSettings(root), signal }: BindSettingsOptions
) {
  const options = { onChange, signal }

  bindFont(root, options)
  bindGlass(root, options)
  bindSound(root, options)
  bindThemeColor(root, options)
  bindThemeMode(root, options)
  syncSettings(root)
}
