import { bindSettings, syncSettings } from '@/components/Settings/settings'
import { bindDialogBackdropClose } from '@/utils/dialog'

const binders = new WeakMap<Element, AbortController>()

function closeOpenMenus() {
  for (const dialog of document.querySelectorAll<HTMLDialogElement>('[data-mobile-menu-dialog]')) {
    if (dialog.open) {
      dialog.close()
    }
  }

  for (const header of document.querySelectorAll<HTMLElement>('header[data-mobile-menu-open]')) {
    delete header.dataset.mobileMenuOpen
  }
}

/** The page's own trigger is inert while the dialog is open, so cover it with the close button. */
function placeCloseButton(closeButton: HTMLElement, trigger: HTMLElement) {
  const { left, top } = trigger.getBoundingClientRect()

  closeButton.style.left = `${left}px`
  closeButton.style.top = `${top}px`
}

function bindMenu(root: Element) {
  const closeButton = root.querySelector<HTMLButtonElement>('[data-mobile-menu-close]')
  const dialog = root.querySelector<HTMLDialogElement>('[data-mobile-menu-dialog]')
  const header = root.closest('header')
  const trigger = root.querySelector<HTMLButtonElement>('[data-mobile-menu-trigger]')

  if (!closeButton || !dialog || !trigger) {
    return
  }

  binders.get(root)?.abort()

  const controller = new AbortController()
  const { signal } = controller

  binders.set(root, controller)

  const syncChrome = (isOpen: boolean) => {
    header?.toggleAttribute('data-mobile-menu-open', isOpen)
    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
    trigger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu')
  }

  const closeDialog = () => {
    if (dialog.open) {
      dialog.close()
    }
  }

  trigger.addEventListener(
    'click',
    () => {
      if (dialog.open) {
        return
      }

      syncSettings(root)
      placeCloseButton(closeButton, trigger)
      dialog.showModal()
      dialog.focus({ preventScroll: true })
      syncChrome(true)
    },
    { signal }
  )

  dialog.addEventListener(
    'close',
    () => {
      syncChrome(false)
    },
    { signal }
  )

  bindDialogBackdropClose(dialog, closeDialog, signal)
  closeButton.addEventListener('click', closeDialog, { signal })

  for (const link of dialog.querySelectorAll<HTMLAnchorElement>('[data-mobile-menu-link]')) {
    link.addEventListener(
      'click',
      (event) => {
        if (event.button !== 0 || event.defaultPrevented) {
          return
        }

        closeDialog()
      },
      { signal }
    )
  }

  bindSettings(root, { signal })
  syncChrome(dialog.open)
}

function bindMobileMenus() {
  for (const menu of document.querySelectorAll('[data-mobile-menu]')) {
    bindMenu(menu)
  }
}

document.addEventListener('astro:before-preparation', closeOpenMenus)
document.addEventListener('astro:page-load', bindMobileMenus)
bindMobileMenus()
