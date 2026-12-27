import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { stripHtmlAndTruncate } from './text.ts'

describe('stripHtmlAndTruncate', () => {
  test('returns an empty string without content', () => {
    assert.equal(stripHtmlAndTruncate(), '')
  })

  test('keeps a space between blocks but not inside inline tags', () => {
    assert.equal(
      stripHtmlAndTruncate('<p>One <em>two</em>.</p><p>Three<br>four</p>'),
      'One two. Three four'
    )
  })

  test('counts the ellipsis toward the limit', () => {
    assert.equal(stripHtmlAndTruncate('one two three', 10), 'one two...')
    assert.equal(stripHtmlAndTruncate('one two three', 9), 'one...')
    assert.equal(stripHtmlAndTruncate('unbroken', 6), 'unb...')
  })

  test('leaves text at the limit alone', () => {
    assert.equal(stripHtmlAndTruncate('one two', 7), 'one two')
  })
})
