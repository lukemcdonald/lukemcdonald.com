import { expect, test } from '../fixtures'

test.describe('navigation', { tag: '@smoke' }, () => {
  test('ClientRouter navigation via the menu keeps the document and chrome without a full reload', async ({
    homePage,
    isMobile,
  }) => {
    await homePage.goto()
    await homePage.markClientRouter()

    if (isMobile) {
      await homePage.header.nav.openMobileMenu()
      await homePage.header.nav.mobileLink('/i-am-a/christian').click()
    } else {
      await homePage.header.nav.openLiveMenu()
      await homePage.header.nav.desktopLink('/i-am-a/christian').click()
    }

    await homePage.waitForPath('/i-am-a/christian')
    expect(await homePage.wasClientRouterPreserved()).toBe(true)

    await homePage.header.homeLink.click()
    await homePage.waitForPath('/')

    expect(await homePage.wasClientRouterPreserved()).toBe(true)
    await expect(homePage.header.root).toBeVisible()
    await expect(homePage.header.nav.root).toBeVisible()
  })
})

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, 'The menu is for touch layouts')
  })

  test('closes from its close button', async ({ homePage }) => {
    const { nav } = homePage.header

    await homePage.goto()
    await nav.openMobileMenu()
    await expect(nav.mobileMenuClose).toHaveAccessibleName('Close menu')

    await nav.mobileMenuClose.click()
    await expect(nav.mobileAppearance).toBeHidden()
  })

  test('opens before the page finishes loading', async ({ homePage }) => {
    await homePage.page.route(/\.(?:avif|jpe?g|png|webp)/u, () => {
      // Never answered, so the load event does not fire
    })
    await homePage.page.goto('/', { waitUntil: 'domcontentloaded' })
    await homePage.header.nav.openMobileMenu()

    await expect(homePage.header.nav.mobileAppearance).toBeVisible()
    expect(await homePage.page.evaluate(() => document.readyState)).toBe('interactive')
  })
})
