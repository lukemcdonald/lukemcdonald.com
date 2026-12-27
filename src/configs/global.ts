import { z } from 'astro/zod'

const authorProfileSchema = z.object({
  network: z.string(),
  url: z.string(),
  username: z.string(),
})

export const authorSchema = z.object({
  email: z.string(),
  name: z.string(),
  profiles: z.array(authorProfileSchema),
  url: z.string(),
})

type Author = z.infer<typeof authorSchema>

const SITE_NAME = 'Luke McDonald'
const DOMAIN = 'lukemcdonald.com'

const SITE_URLS = {
  hostname: DOMAIN,
  origin: `https://${DOMAIN}`,
} as const

export const GLOBAL_CONFIG = {
  author: {
    email: 'thelukemcdonald@gmail.com',
    name: SITE_NAME,
    profiles: [
      { network: 'GitHub', url: 'https://github.com/lukemcdonald', username: 'lukemcdonald' },
      {
        network: 'LinkedIn',
        url: 'https://www.linkedin.com/in/thelukemcdonald',
        username: 'thelukemcdonald',
      },
    ],
    url: SITE_URLS.origin,
  } satisfies Author,
  // Resolved --color-primary-50; the committed icon tiles sit on this fill.
  backgroundColor: '#fafaf9',
  dir: 'ltr',
  lang: 'en',
  name: SITE_NAME,
  site: SITE_URLS,
  themeColor: '#122023',
} as const

export function getContactLinks() {
  const { email, profiles } = GLOBAL_CONFIG.author

  return [
    { href: `mailto:${email}`, title: 'Email' },
    ...profiles.map((profile) => ({ href: profile.url, title: profile.network })),
  ]
}
