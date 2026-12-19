// @ts-check
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/**
 * Source code imports through the `@/` alias (→ src/), never with dot paths.
 * @type {import('eslint').Linter.RulesRecord}
 */
const noRelativeImports = {
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: ['./*', '../*'],
          message: 'Import through the @/ alias (it points at src/), not a relative path.',
        },
      ],
    },
  ],
};

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'node_modules/', 'coverage/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['src/**/*.{ts,astro}', 'test/**/*.ts'],
    rules: noRelativeImports,
  },
);
