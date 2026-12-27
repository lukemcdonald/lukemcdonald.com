import { expect, test } from '../fixtures'

test.describe('navigation', { tag: '@smoke' }, () => {
  test('ClientRouter navigation via the menu keeps the document and chrome without a full reload', async ({
    homePage,
    isMobile,
  }) => {
    await homePage.goto()
    await expect(homePage.header.root).toBeVisible()
    await expect(homePage.header.nav.root).toBeVisible()
    await homePage.markClientRouter()
    await homePage.page.mouse.move(0, 0)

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
    await homePage.page.mouse.move(0, 0)

    expect(await homePage.wasClientRouterPreserved()).toBe(true)
    await expect(homePage.header.root).toBeVisible()
    await expect(homePage.header.nav.root).toBeVisible()
  })
})

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, 'The menu is for touch layouts')
  })

  test('has a close button over the header icon', async ({ homePage }) => {
    const { nav } = homePage.header

    await homePage.goto()

    const triggerBox = await nav.mobileMenuTrigger.boundingBox()

    await nav.openMobileMenu()
    await expect(nav.mobileMenuClose).toHaveAccessibleName('Close menu')
    expect(await nav.mobileMenuClose.boundingBox()).toEqual(triggerBox)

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
