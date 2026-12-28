import { getStorageItem, setStorageItem, STORAGE_KEYS } from '@/utils/storage'

const binders = new WeakMap<Element, AbortController>()

function dismissWidget() {
  document.documentElement.dataset.resumeMcpHidden = ''
  setStorageItem(STORAGE_KEYS.resumeMcpWidget, '1')
}

function bindWidget(root: HTMLElement) {
  if (getStorageItem(STORAGE_KEYS.resumeMcpWidget)) {
    dismissWidget()
    return
  }

  const dismiss = root.querySelector<HTMLButtonElement>('[data-resume-mcp-dismiss]')
  const toggle = root.querySelector<HTMLButtonElement>('[data-resume-mcp-toggle]')

  binders.get(root)?.abort()

  const controller = new AbortController()
  const { signal } = controller

  binders.set(root, controller)

  dismiss?.addEventListener('click', dismissWidget, { signal })

  toggle?.addEventListener(
    'click',
    () => {
      const open = Object.hasOwn(root.dataset, 'open')

      root.toggleAttribute('data-open', !open)
      toggle.setAttribute('aria-expanded', String(!open))
    },
    { signal }
  )
}

function bindWidgets() {
  for (const widget of document.querySelectorAll<HTMLElement>('[data-resume-mcp-widget]')) {
    bindWidget(widget)
  }
}

document.addEventListener('astro:page-load', bindWidgets)
