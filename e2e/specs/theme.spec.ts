import { STORAGE_KEYS } from '../../src/utils/storage'
import { expect, test } from '../fixtures'

test.describe('theme', { tag: '@smoke' }, () => {
  test('appearance choice persists across ClientRouter navigation and reload', async ({
    homePage,
    isMobile,
  }) => {
    await homePage.goto()

    if (isMobile) {
      await homePage.header.nav.openMobileMenu()
      await homePage.header.nav.mobileAppearance.selectOption('dark')
      await homePage.header.nav.closeMobileMenu()
    } else {
      await homePage.header.commandPalette.openWithKeyboard()
      await homePage.header.commandPalette.themeToggle.select('dark')
      await homePage.header.commandPalette.closeWithKeyboard()
    }

    await expect.poll(() => homePage.isDarkMode()).toBe(true)
    await expect.poll(() => homePage.storedThemeMode()).toBe('dark')

    await homePage.greetingLink('/i-am-a/christian').click()
    await homePage.waitForPath('/i-am-a/christian')
    await expect.poll(() => homePage.isDarkMode()).toBe(true)
    await expect.poll(() => homePage.storedThemeMode()).toBe('dark')

    await homePage.page.reload()
    await homePage.main.waitFor({ state: 'visible' })
    await expect.poll(() => homePage.isDarkMode()).toBe(true)
    await expect.poll(() => homePage.storedThemeMode()).toBe('dark')
  })

  test('an invalid stored mode falls back to the system preference before paint', async ({
    homePage,
  }) => {
    await homePage.page.emulateMedia({ colorScheme: 'dark' })
    await homePage.page.addInitScript((key) => {
      localStorage.setItem(key, 'auto')
    }, STORAGE_KEYS.themeMode)
    // Bundled scripts correct the mode later, so leave only the inline script to set it.
    await homePage.page.route('**/_astro/*.js', (route) => route.abort())
    await homePage.goto()

    expect(await homePage.isDarkMode()).toBe(true)
  })
})
