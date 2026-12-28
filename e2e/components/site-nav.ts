import type { Page } from '@playwright/test'

import { toNavMenuId } from '../../src/features/navigation/navigation.utils'
import { navLinkTestId, TEST_ID } from '../constants'

export class SiteNav {
  readonly desktopNav
  readonly liveMenuTrigger
  readonly mobileAppearance
  readonly mobileFont
  readonly mobileMenu
  readonly mobileMenuClose
  readonly mobileMenuTrigger
  readonly page: Page
  readonly root

  constructor(page: Page) {
    this.desktopNav = page.getByTestId(TEST_ID.desktopNav)
    this.liveMenuTrigger = this.desktopNav.getByTestId(toNavMenuId('Live'))
    this.mobileMenu = page.getByTestId(TEST_ID.mobileMenu)
    this.mobileAppearance = this.mobileMenu.getByTestId(TEST_ID.mobileAppearance)
    this.mobileFont = this.mobileMenu.getByTestId(TEST_ID.mobileFont)
    this.mobileMenuClose = this.mobileMenu.getByTestId(TEST_ID.mobileMenuClose)
    this.mobileMenuTrigger = this.mobileMenu.getByTestId(TEST_ID.mobileMenuTrigger)
    this.page = page
    this.root = page.getByTestId(TEST_ID.siteNav)
  }

  async closeMobileMenu() {
    await this.page.keyboard.press('Escape')
    await this.mobileAppearance.waitFor({ state: 'hidden' })
  }

  desktopLink(href: string) {
    return this.desktopNav.getByTestId(navLinkTestId(href))
  }

  mobileLink(href: string) {
    return this.mobileMenu.getByTestId(navLinkTestId(href))
  }

  async openLiveMenu() {
    await this.liveMenuTrigger.click()
  }

  async openMobileMenu() {
    await this.mobileMenuTrigger.click()
    await this.mobileAppearance.waitFor({ state: 'visible' })
  }
}
