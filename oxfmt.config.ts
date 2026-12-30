import shared from '@thelukemcdonald/config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...shared,
  ignorePatterns: [...shared.ignorePatterns, '.agents/**', '.claude/**', 'docs/**'],
  sortTailwindcss: {
    ...shared.sortTailwindcss,
    stylesheet: './src/assets/styles/global.css',
  },
})
