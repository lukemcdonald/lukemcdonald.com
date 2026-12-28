// @ts-check
import netlify from '@astrojs/netlify'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import ogKit from 'astro-og-kit/integration'
import { defineConfig, fontProviders } from 'astro/config'

import { FONT_SOURCE_FAMILIES } from './src/components/Settings/Font/pairings.js'
import { ENV_SCHEMA } from './src/configs/env.js'
import { GLOBAL_CONFIG } from './src/configs/global.js'
import { og } from './src/og.js'
import { applySitemapLastmod } from './src/utils/seo/sitemap.js'

function resolveSiteUrl() {
  const context = process.env.CONTEXT
  const deployPrimeUrl = process.env.DEPLOY_PRIME_URL

  if (deployPrimeUrl && (context === 'deploy-preview' || context === 'branch-deploy')) {
    return deployPrimeUrl
  }

  return GLOBAL_CONFIG.site.origin
}

export default defineConfig({
  adapter: netlify(),
  env: {
    schema: ENV_SCHEMA,
  },
  fonts: FONT_SOURCE_FAMILIES.map((family) => {
    return {
      ...family,
      provider: fontProviders.fontsource(),
      styles: ['normal'],
      subsets: ['latin'],
    }
  }),
  image: {
    layout: 'constrained',
    // Breaks with Tailwind if enabled
    responsiveStyles: false,
  },
  integrations: [
    ogKit(og),
    sitemap({
      filter: (page) => !page.includes('/dev/'),
      serialize: applySitemapLastmod,
    }),
  ],
  prefetch: {
    prefetchAll: true,
  },
  server: {
    port: 3000,
  },
  session: false,
  site: resolveSiteUrl(),
  trailingSlash: 'never',
  vite: {
    build: {
      // Match Tailwind's targets. Astro's default drops prefixes that Safari 17 and older need.
      cssTarget: ['chrome111', 'firefox128', 'ios16.4', 'safari16.4'],
    },
    plugins: [tailwindcss()],
  },
})
