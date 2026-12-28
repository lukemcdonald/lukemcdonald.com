import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { isPublishedPage, omitIndexPage, sortPages, toPageSeo } from './pages.utils.ts'

type PageStub = Parameters<typeof sortPages>[0][number]

function page(
  id: string,
  data: {
    draft?: boolean
    order?: number
    title: string
  }
): PageStub {
  return {
    collection: 'pages',
    data: {
      draft: data.draft ?? false,
      order: data.order,
      title: data.title,
    },
    id,
  } as PageStub
}

describe('isPublishedPage', () => {
  test('hides drafts', () => {
    assert.equal(isPublishedPage(page('secret.md', { draft: true, title: 'Secret' })), false)
    assert.equal(isPublishedPage(page('hello.md', { title: 'Hello' })), true)
  })
})

describe('omitIndexPage', () => {
  test('drops the homepage index entry and keeps other pages', () => {
    const index = { id: 'index' }
    const christian = { id: 'i-am-a/christian' }
    const talks = { id: 'tread-talks' }

    assert.deepEqual(omitIndexPage([index, christian, talks]), [christian, talks])
  })
})

describe('toPageSeo', () => {
  test('prefers seo.description over frontmatter description and rendered html', () => {
    const seo = toPageSeo({
      data: {
        description: 'Frontmatter summary.',
        seo: { description: 'SEO override.' },
        title: 'About',
      },
      rendered: { html: '<p>Rendered body.</p>' },
    })

    assert.equal(seo.description, 'SEO override.')
  })

  test('prefers frontmatter description over rendered html', () => {
    const seo = toPageSeo({
      data: {
        description: 'Frontmatter summary.',
        title: 'About',
      },
      rendered: { html: '<p>Rendered body.</p>' },
    })

    assert.equal(seo.description, 'Frontmatter summary.')
  })

  test('falls back to rendered html when no description fields exist', () => {
    const seo = toPageSeo({
      data: { title: 'About' },
      rendered: { html: '<p>Rendered body.</p>' },
    })

    assert.equal(seo.description, '<p>Rendered body.</p>')
  })

  test('prefers seo.title over the page title', () => {
    const seo = toPageSeo({
      data: {
        seo: { title: 'Custom title' },
        title: 'About',
      },
    })

    assert.equal(seo.title, 'Custom title')
  })

  test('passes through seo.ogImage', () => {
    const seo = toPageSeo({
      data: {
        seo: { ogImage: '/custom-share.jpg' },
        title: 'About',
      },
    })

    assert.equal(seo.ogImage, '/custom-share.jpg')
  })

  test('leaves ogImage undefined when omitted', () => {
    const seo = toPageSeo({
      data: { title: 'About' },
    })

    assert.equal(seo.ogImage, undefined)
    assert.equal(seo.title, 'About')
    assert.equal(seo.description, undefined)
  })
})

describe('sortPages', () => {
  const alpha = page('a.md', { title: 'Alpha' })
  const zeta = page('z.md', { order: 1, title: 'Zeta' })
  const beta = page('b.md', { order: 2, title: 'Beta' })

  test('sorts by title by default', () => {
    assert.deepEqual(
      sortPages([zeta, alpha, beta]).map((entry) => entry.data.title),
      ['Alpha', 'Beta', 'Zeta']
    )
  })

  test('sorts by order then title', () => {
    const gamma = page('g.md', { title: 'Gamma' })

    assert.deepEqual(
      sortPages([gamma, alpha, beta, zeta], { sortBy: 'order' }).map((entry) => entry.id),
      ['z.md', 'b.md', 'a.md', 'g.md']
    )
  })
})
