import { expect, test } from '../fixtures'

test.describe('easter egg codes', () => {
  test('typing a word toggles its egg', async ({ homePage }) => {
    await homePage.goto()
    await homePage.page.keyboard.type('iowa')

    await expect(homePage.easterEgg).toHaveAttribute('data-easter-egg', 'aurora')

    await homePage.page.keyboard.type('iowa')
    await expect(homePage.easterEgg).toHaveCount(0)
  })

  test(
    'typing a code in the palette does not activate an egg',
    { tag: '@desktop' },
    async ({ homePage }) => {
      const palette = homePage.header.commandPalette

      await homePage.goto()
      await palette.openWithKeyboard()
      await palette.input.pressSequentially('iowa')

      await expect(homePage.easterEgg).toHaveCount(0)
      await expect(palette.input).toHaveValue('iowa')
    }
  )
})

test.describe('egg styles', () => {
  test('aurora paints its wash', async ({ homePage }) => {
    await homePage.goto()
    await homePage.page.keyboard.type('iowa')

    await expect.poll(() => homePage.eggWashAnimation()).toBe('aurora-wash')
  })

  test('lamp honors reduced motion after aurora was used', async ({ homePage }) => {
    await homePage.page.emulateMedia({ reducedMotion: 'reduce' })
    await homePage.goto()
    await homePage.page.keyboard.type('selah')
    await expect(homePage.lamp).toBeAttached()
    await homePage.page.keyboard.type('iowa')
    await expect(homePage.easterEgg).toHaveAttribute('data-easter-egg', 'aurora')
    await homePage.page.keyboard.type('selah')
    await expect(homePage.lamp).toBeAttached()

    expect(await homePage.eggWashAnimation()).toBe('none')
  })

  test('dismissing lamp while its styles load leaves nothing behind', async ({ homePage }) => {
    const { promise: held, resolve: release } = Promise.withResolvers<true>()

    await homePage.page.route(/aurora[^/]*\.css/u, async (route) => {
      await held
      await route.continue()
    })
    await homePage.goto()

    const stylesRequested = homePage.page.waitForRequest(/aurora[^/]*\.css/u)

    await homePage.page.keyboard.type('selah')
    await stylesRequested
    await homePage.page.keyboard.press('Escape')
    await expect(homePage.easterEgg).toHaveCount(0)

    const stylesLoaded = homePage.page.waitForResponse(/aurora[^/]*\.css/u)

    release(true)
    await stylesLoaded
    await homePage.page.waitForLoadState('networkidle')
    await expect(homePage.lamp).toHaveCount(0)
  })
})

test.describe('konami', { tag: ['@desktop'] }, () => {
  test('opens the command palette on Secrets', async ({ homePage }) => {
    const palette = homePage.header.commandPalette

    await homePage.goto()
    await palette.markEggFound('aurora')
    await palette.openSecretsWithKonami()

    await expect(palette.host).toBeVisible()
    await expect(palette.secrets).toBeVisible()
    await expect(palette.egg('aurora')).toBeVisible()
    await expect(palette.input).toBeFocused()
    await expect(palette.input).toHaveValue('')
  })
})

test.describe('fca easter egg', () => {
  test('opens the video lightbox from the code and unloads it on close', async ({ homePage }) => {
    const egg = homePage.fcaEgg

    await homePage.goto()
    await expect(egg.iframe).toHaveCount(0)

    await egg.trigger()
    await expect(egg.dialog).toBeVisible()
    await expect(egg.iframe).toBeVisible()
    await expect(egg.iframe).toHaveAttribute('src', /wM0if-w6PEs/u)

    await egg.closeWithKeyboard()
    await expect(egg.iframe).toHaveCount(0)
    await expect(egg.dialog).toBeHidden()

    await homePage.page.reload()
    await homePage.main.waitFor({ state: 'visible' })
    await expect(egg.dialog).toBeHidden()
    await expect(egg.iframe).toHaveCount(0)
  })

  test(
    'marks the secret found in the command palette',
    { tag: '@desktop' },
    async ({ homePage }) => {
      const palette = homePage.header.commandPalette

      await homePage.goto()
      await homePage.fcaEgg.trigger()
      await homePage.fcaEgg.closeWithKeyboard()
      await palette.openWithKeyboard()
      await palette.openSecretsWithKeyboard()

      await expect(palette.egg('fca')).toBeVisible()
    }
  )
})
