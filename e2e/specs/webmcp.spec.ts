import { expect, test } from '../fixtures'

test.describe('WebMCP', () => {
  test('registers tools that open the home page', async ({ homePage }) => {
    await homePage.page.addInitScript(() => {
      const tools: { execute: (input: unknown) => unknown; name: string }[] = []

      Object.defineProperty(document, 'modelContext', {
        value: { registerTool: (tool: (typeof tools)[number]) => tools.push(tool) },
      })
      Object.assign(window, { webMcpTools: tools })
    })
    await homePage.goto({ path: '/resume' })
    await homePage.page.waitForFunction(() => {
      const { webMcpTools } = window as unknown as { webMcpTools: unknown[] }

      return webMcpTools.length === 6
    })

    const result = await homePage.page.evaluate(() => {
      const { webMcpTools } = window as unknown as {
        webMcpTools: { execute: (input: unknown) => unknown; name: string }[]
      }

      return webMcpTools.find((tool) => tool.name === 'navigate_to_page')?.execute({ page: '/' })
    })

    expect(result).toBe('Opened Home (/).')
    await homePage.waitForPath('/')
  })
})
