import type { APIRoute } from 'astro'

import { loadResumeData } from '@/features/resume/resume.server'

export const GET: APIRoute = async () => {
  const result = await loadResumeData()

  return Response.json(result, {
    headers: {
      'Content-Type': 'application/json',
    },
  })
}
