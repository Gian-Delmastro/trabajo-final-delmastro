import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      /*
      Los contexts exportan el Provider y su hook en el mismo archivo (patron de la cursada):
      lo permitimos, solo afecta al recargado en caliente de Vite en desarrollo.
      */
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    /* Cada context exporta su Provider y el hook para usarlo en el mismo archivo (patron de la cursada) */
    files: ['src/Contexts/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    /* Los tests corren en Node + jsdom: tienen globals de vitest */
    files: ['**/*.test.{js,jsx}', 'src/test/**'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.vitest },
    },
  },
])
