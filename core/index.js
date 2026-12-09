import eslintCommentsConfigs from '@eslint-community/eslint-plugin-eslint-comments/configs'
import { fixupConfigRules } from '@eslint/compat'
import eslint from '@eslint/js'
import stylisticPlugin from '@stylistic/eslint-plugin'
import importPlugin from 'eslint-plugin-import-x'
import typescriptEslint from 'typescript-eslint'
import rules from './src/rules.js'

/** Flat config presets may be one object or an array; spread needs an iterable. */
function asConfigArray(config) {
  if (config == null) return []
  return Array.isArray(config) ? config : [config]
}

const tsEslint = typescriptEslint.default ?? typescriptEslint

const eslintCommentsRecommended = (eslintCommentsConfigs.default ?? eslintCommentsConfigs).recommended

/*
 * eslint-plugin-import-x and @eslint-community/eslint-plugin-eslint-comments are registered under the
 * legacy keys (`import/*`, `eslint-comments/*`), so rule names used by consumers keep working.
 */
const eslintCommentsPlugin = eslintCommentsRecommended.plugins['@eslint-community/eslint-comments']
const eslintCommentsRules = Object.fromEntries(
  Object.entries(eslintCommentsRecommended.rules).map(([name, value]) => [
    name.replace('@eslint-community/eslint-comments/', 'eslint-comments/'),
    value,
  ]),
)

export default fixupConfigRules([
  eslint.configs.recommended,
  {
    plugins: { 'eslint-comments': eslintCommentsPlugin },
    rules: eslintCommentsRules,
  },
  // recommendedTypeChecked already contains every rule from `recommended`
  ...asConfigArray(tsEslint.configs.eslintRecommended),
  ...asConfigArray(tsEslint.configs.recommendedTypeChecked),
  {
    languageOptions: {
      parser: tsEslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.json',
        tsconfigRootDir: process.cwd(),
      },
    },
    plugins: {
      '@typescript-eslint': tsEslint.plugin,
      import: importPlugin,
      '@stylistic': stylisticPlugin,
    },
    rules,
  },
])
