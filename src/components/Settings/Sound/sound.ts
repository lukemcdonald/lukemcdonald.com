import type { SettingChange } from '../picker'

import { PALETTE_CHROME } from '@/components/CommandPalette/chrome'
import { toggleClasses } from '@/utils/toggle-classes'

import { afterSettingChange } from '../picker'
import { getSoundPreference, toggleSoundPreference } from './utils'

export function formatSoundToggleLabel(isOn: boolean) {
  return {
    label: isOn ? 'Sounds on' : 'Sounds off',
    pressed: isOn ? 'true' : 'false',
    toggle: isOn ? 'Disable interaction sounds' : 'Enable interaction sounds',
  }
}

export function syncSound(root: Element, highlighted = false) {
  const soundToggle = root.querySelector<HTMLButtonElement>('[data-sound-toggle]')

  if (!soundToggle) {
    return
  }

  const preference = getSoundPreference()
  const copy = formatSoundToggleLabel(preference === 'on')

  soundToggle.setAttribute('aria-label', copy.toggle)
  soundToggle.setAttribute('aria-pressed', copy.pressed)
  soundToggle.title = copy.label
  soundToggle.querySelector('[data-sound-label]')?.replaceChildren(copy.label)
  for (const icon of soundToggle.querySelectorAll<HTMLElement>('[data-sound-icon]')) {
    icon.classList.toggle('hidden', icon.dataset.soundIcon !== preference)
  }
  toggleClasses(soundToggle, PALETTE_CHROME.activeFill, highlighted)
}

export function bindSound(root: Element, { onChange, signal }: SettingChange) {
  root.querySelector<HTMLButtonElement>('[data-sound-toggle]')?.addEventListener(
    'click',
    () => {
      toggleSoundPreference()
      afterSettingChange(onChange, () => syncSound(root))
    },
    { signal }
  )
}
