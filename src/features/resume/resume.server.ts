import type { ResumeData } from './resume.types'

import { getCollection } from 'astro:content'

import { buildResumeData } from './resume.utils'

export async function loadResumeData(): Promise<ResumeData> {
  const entries = await getCollection('resume')

  return buildResumeData(entries)
}
