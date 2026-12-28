import type { Page } from '@playwright/test'

export class OptionToggle<Option extends string> {
  readonly page: Page
  readonly root
  readonly toOptionTestId: (option: Option) => string

  constructor(page: Page, rootTestId: string, toOptionTestId: (option: Option) => string) {
    this.page = page
    this.root = page.getByTestId(rootTestId)
    this.toOptionTestId = toOptionTestId
  }

  option(option: Option) {
    return this.page.getByTestId(this.toOptionTestId(option))
  }

  async select(option: Option) {
    await this.root.click()
    await this.option(option).click()
  }
}
