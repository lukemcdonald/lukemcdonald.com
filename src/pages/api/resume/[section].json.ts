import type { APIRoute } from 'astro'

import { loadResumeData } from '@/features/resume/resume.server'

/** Required by Astro for dynamic routes. */
export async function getStaticPaths() {
  const data = await loadResumeData()

  return Object.entries(data).map(([section, payload]) => ({
    params: { section },
    props: { payload },
  }))
}

export const GET: APIRoute = ({ props }) => {
  return Response.json(props.payload)
}
