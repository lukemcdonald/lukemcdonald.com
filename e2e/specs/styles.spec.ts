import { expect, test } from '../fixtures'

test.describe('built styles', () => {
  test('keep the glass blur prefix Safari 17 and older need', async ({ homePage }) => {
    await homePage.goto()

    // Chromium treats both names as one property, so read the CSS as text.
    const css = await homePage.page.evaluate(async () => {
      const links = document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
      const sheets = await Promise.all(
        Array.from(links, async ({ href }) => {
          const response = await fetch(href)

          return response.text()
        })
      )

      return sheets.join('\n')
    })

    // The leading brace or semicolon skips the `@supports` condition, which always has the prefix.
    expect(css).toMatch(/[{;]\s*-webkit-backdrop-filter:\s*blur\(/u)
  })
})
