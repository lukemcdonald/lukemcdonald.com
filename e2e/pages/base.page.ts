import type { SiteTheme } from '../routes'
import type { Page } from '@playwright/test'

import { STORAGE_KEYS } from '../../src/utils/storage'
import { FcaEgg } from '../components/fca-egg'
import { SiteHeader } from '../components/site-header'
import { SkipLink } from '../components/skip-link'
import { TEST_ID, THEME_SEED_LOCK_KEY } from '../constants'

export class BasePage {
  readonly easterEgg
  readonly fcaEgg: FcaEgg
  readonly header: SiteHeader
  readonly lamp
  readonly main
  readonly page: Page
  readonly pageTitle
  readonly path: string
  readonly skipLink: SkipLink

  constructor(page: Page, path = '/') {
    this.easterEgg = page.getByTestId(TEST_ID.easterEgg)
    this.fcaEgg = new FcaEgg(page)
    this.header = new SiteHeader(page)
    this.lamp = page.locator('[data-lamp]')
    this.main = page.getByTestId(TEST_ID.main)
    this.page = page
    this.pageTitle = page.getByTestId(TEST_ID.pageTitle)
    this.path = path
    this.skipLink = new SkipLink(page)
  }

  eggWashAnimation() {
    return this.page.evaluate(() => {
      return getComputedStyle(document.documentElement, '::before').animationName
    })
  }

  async goto(options: { path?: string; theme?: SiteTheme } = {}) {
    const path = options.path ?? this.path

    if (options.theme) {
      await this.page.addInitScript(
        ({ key, lockKey, theme }) => {
          if (sessionStorage.getItem(lockKey)) {
            return
          }

          localStorage.setItem(key, theme)
          sessionStorage.setItem(lockKey, '1')
        },
        { key: STORAGE_KEYS.themeMode, lockKey: THEME_SEED_LOCK_KEY, theme: options.theme }
      )
    }

    await this.page.goto(path)
    await this.main.waitFor({ state: 'visible' })
  }

  isDarkMode() {
    return this.page.evaluate(() => {
      return document.documentElement.classList.contains('dark')
    })
  }

  async markClientRouter() {
    await this.page.evaluate(() => {
      Object.assign(window, { __e2eClientRouter: true })
    })
  }

  storedFontPairing() {
    return this.page.evaluate((key) => {
      return localStorage.getItem(key)
    }, STORAGE_KEYS.font)
  }

  storedThemeMode() {
    return this.page.evaluate((key) => {
      return localStorage.getItem(key)
    }, STORAGE_KEYS.themeMode)
  }

  async waitForPath(path: string) {
    await this.page.waitForURL(path)
    await this.main.waitFor({ state: 'visible' })
    await this.page.waitForFunction(() => {
      return !Object.hasOwn(document.documentElement.dataset, 'astroTransition')
    })
  }

  wasClientRouterPreserved() {
    return this.page.evaluate(() => {
      return Object.hasOwn(window, '__e2eClientRouter')
    })
  }
}
