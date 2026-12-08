import { defineConfig } from 'oxlint'
import astro from 'ultracite/oxlint/astro'
import core from 'ultracite/oxlint/core'
import playwright from 'ultracite/oxlint/playwright'

export default defineConfig({
  extends: [core, astro, playwright],
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    '.agents/**',
    '.claude/**',
    '.netlify/**',
    '.pnpm-store/**',
    'docs/**',
  ],
  overrides: [
    {
      files: ['**/*.test.ts'],
      rules: {
        // Async mocks match the signatures they stand in for
        'require-await': 'off',
        'unicorn/consistent-function-scoping': 'off',
      },
    },
  ],
  rules: {
    // Conflicts with "return on its own line" in AGENTS.md
    'arrow-body-style': 'off',
    'func-style': 'off',
    // Astro bundles <script> as modules and wraps define:vars scripts in a function
    'no-implicit-globals': 'off',
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            message:
              'Do not import from "@lucide/astro". Use direct imports to improve dev performance e.g. import ChevronDown from "@lucide/astro/icons/chevron-down".',
            name: '@lucide/astro',
          },
        ],
      },
    ],
    'no-use-before-define': 'off',
    'oxc/no-barrel-file': 'off',
    // Allow fire-and-forget `void promise.then(...)`
    'promise/always-return': ['error', { ignoreLastCallback: true }],
    'promise/prefer-await-to-then': 'off',
    // Astro components use `interface Props extends ...`
    'typescript/consistent-type-definitions': 'off',
    // Astro components are PascalCase files
    'unicorn/filename-case': 'off',
  },
})
