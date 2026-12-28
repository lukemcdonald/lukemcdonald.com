import type { APIRoute } from 'astro'

import { loadResumeData } from '@/features/resume/resume.server'

export const GET: APIRoute = async () => {
  return Response.json(await loadResumeData())
}
