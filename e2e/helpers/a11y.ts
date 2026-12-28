import type { AxeBuilder } from '@axe-core/playwright'

type AxeResults = Awaited<ReturnType<AxeBuilder['analyze']>>

export function summarizeViolations(violations: AxeResults['violations']) {
  return violations.map((violation) => {
    return {
      help: violation.help,
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => node.target),
    }
  })
}
