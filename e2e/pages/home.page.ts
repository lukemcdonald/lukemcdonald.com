import { greetingLinkTestId } from '../constants'
import { BasePage } from './base.page'

export class HomePage extends BasePage {
  greetingLink(href: string) {
    return this.page.getByTestId(greetingLinkTestId(href))
  }
}
