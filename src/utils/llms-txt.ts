import { GLOBAL_CONFIG } from '@/configs/global'
import { MCP_PATH } from '@/features/mcp/mcp.constants'
import { omitIndexPage, toPageSeo } from '@/features/pages/pages.utils'
import { toPageHref } from '@/utils/content'
import { stripHtmlAndTruncate } from '@/utils/text'

type LlmsLink = {
  href: string
  notes?: string
  title: string
}

type LlmsPage = {
  data: {
    description?: string
    seo?: {
      description?: string
    }
    title: string
  }
  id: string
}

type LlmsResume = {
  basics: {
    intro?: string
    label?: string
  }
}

function formatLink({ href, notes, title }: LlmsLink) {
  if (!notes) {
    return `- [${title}](${href})`
  }

  return `- [${title}](${href}): ${notes}`
}

function formatSection(title: string, links: LlmsLink[]) {
  return `## ${title}\n\n${links.map(formatLink).join('\n')}`
}

function formatSummary(pages: LlmsPage[], resume: LlmsResume) {
  const home = pages.find((page) => {
    return page.id === 'index'
  })

  return stripHtmlAndTruncate((home && toPageSeo(home).description) || resume.basics.intro)
}

function pageLinks(pages: LlmsPage[], resume: LlmsResume, origin: string | URL): LlmsLink[] {
  return [
    {
      href: toPageHref('index', origin),
      title: 'Home',
    },
    {
      href: new URL('/resume', origin).href,
      notes: resume.basics.label,
      title: 'Resume',
    },
    ...omitIndexPage(pages).map((page) => {
      return {
        href: toPageHref(page.id, origin),
        notes: stripHtmlAndTruncate(page.data.description),
        title: page.data.title,
      }
    }),
  ]
}

function resumeLinks(resume: LlmsResume, origin: string | URL): LlmsLink[] {
  return [
    {
      href: new URL('/api/resume.json', origin).href,
      title: 'Full resume',
    },
    ...Object.keys(resume)
      .toSorted((left, right) => {
        return left.localeCompare(right)
      })
      .map((section) => {
        return {
          href: new URL(`/api/resume/${section}.json`, origin).href,
          title: `${section.charAt(0).toUpperCase()}${section.slice(1)}`,
        }
      }),
  ]
}

function contactLinks(): LlmsLink[] {
  const { email, profiles } = GLOBAL_CONFIG.author

  return [
    {
      href: `mailto:${email}`,
      title: 'Email',
    },
    ...profiles.map((profile) => {
      return {
        href: profile.url,
        title: profile.network,
      }
    }),
  ]
}

export function createLlmsTxt<T extends LlmsResume>({
  name,
  origin,
  pages,
  resume,
}: {
  name: string
  origin: string | URL
  pages: LlmsPage[]
  resume: T
}) {
  const summary = formatSummary(pages, resume)
  const parts = [`# ${name}`]

  if (summary) {
    parts.push(`> ${summary}`)
  }

  parts.push(
    formatSection('Pages', pageLinks(pages, resume, origin)),
    formatSection('Resume', resumeLinks(resume, origin)),
    formatSection('Contact', contactLinks()),
    formatSection('MCP', [
      {
        href: new URL(MCP_PATH, origin).href,
        notes: 'Read-only tools for profile, resume, and pages',
        title: 'Site MCP server',
      },
    ])
  )

  return `${parts.join('\n\n')}\n`
}
