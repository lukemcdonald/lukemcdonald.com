import { bindSettings } from '@/components/Settings/settings'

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

function bindMenu(root: Element) {
  const dialog = root.querySelector<HTMLDialogElement>('[data-mobile-menu-dialog]')
  const header = root.closest('header')
  const trigger = root.querySelector<HTMLButtonElement>('[data-mobile-menu-trigger]')

  if (!dialog || !trigger) {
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

  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) {
        closeDialog()
      }
    },
    { signal }
  )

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
