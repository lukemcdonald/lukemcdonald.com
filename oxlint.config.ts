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
  rules: {
    // Conflicts with "return on its own line" in AGENTS.md
    'arrow-body-style': 'off',
    'func-names': 'off',
    'func-style': 'off',
    'import/no-named-as-default': 'off',
    'no-await-in-loop': 'off',
    'no-console': 'warn',
    // Empty catch is the pattern for blocked storage and best-effort DOM work
    'no-empty': ['error', { allowEmptyCatch: true }],
    'no-implicit-globals': 'off',
    'no-inline-comments': 'off',
    'no-plusplus': 'off',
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
    'no-shadow': 'off',
    'no-use-before-define': 'off',
    'no-useless-return': 'off',
    'node/callback-return': 'off',
    'oxc/no-barrel-file': 'off',
    'prefer-destructuring': 'off',
    'prefer-named-capture-group': 'off',
    'promise/always-return': 'off',
    'promise/avoid-new': 'off',
    'promise/prefer-await-to-callbacks': 'off',
    'promise/prefer-await-to-then': 'off',
    'require-await': 'off',
    'require-unicode-regexp': 'off',
    'sort-keys': 'off',
    // Astro components use `interface Props extends ...`
    'typescript/consistent-type-definitions': 'off',
    'typescript/no-empty-interface': 'off',
    'typescript/no-empty-object-type': [
      'error',
      { allowInterfaces: 'with-single-extends', allowWithName: 'Props$' },
    ],
    'unicorn/consistent-function-scoping': 'off',
    // Astro components are PascalCase files
    'unicorn/filename-case': 'off',
    'unicorn/import-style': 'off',
    'unicorn/no-array-for-each': 'off',
    'unicorn/prefer-export-from': 'off',
    'unicorn/prefer-query-selector': 'off',
  },
})
