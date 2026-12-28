import { expect, test } from '../fixtures'

test.describe('WebMCP', () => {
  test('registers tools that open the home page', async ({ resumePage }) => {
    await resumePage.page.addInitScript(() => {
      const tools: { execute: (input: unknown) => unknown; name: string }[] = []

      Object.defineProperty(document, 'modelContext', {
        value: { registerTool: (tool: (typeof tools)[number]) => tools.push(tool) },
      })
      Object.assign(window, { webMcpTools: tools })
    })
    await resumePage.goto()
    await resumePage.page.waitForFunction(() => {
      const { webMcpTools } = window as unknown as { webMcpTools: unknown[] }

      return webMcpTools.length === 6
    })

    const result = await resumePage.page.evaluate(() => {
      const { webMcpTools } = window as unknown as {
        webMcpTools: { execute: (input: unknown) => unknown; name: string }[]
      }

      return webMcpTools.find((tool) => tool.name === 'navigate_to_page')?.execute({ page: '/' })
    })

    expect(result).toBe('Opened Home (/).')
    await resumePage.waitForPath('/')
  })
})
