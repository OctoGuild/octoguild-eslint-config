export default {
  // camelCase doesn't make sense when server send data in different formats.
  camelcase: 'off',
  'no-use-before-define': 'off',
  'dot-notation': 'off',

  // Buggy. conflicts with arrow-only rule. Some functions don't have to return value. forEach function as an example
  'consistent-return': 'off',
  'no-alert': 'off',
  'new-cap': 'off',
  'class-methods-use-this': 'off',
  // `== null` / `!= null` stay allowed
  eqeqeq: ['warn', 'smart'],
  'import/default': 'off',
  'no-invalid-this': 'off',
  'prefer-const': 'off',
  'no-empty': ['error', { allowEmptyCatch: true }],
  'import/no-unresolved': 'off', // use ts version rule
  'import/extensions': 'off',
  'no-param-reassign': 'off',

  // formatting: core eslint formatting rules are deprecated, @stylistic replaces them.
  // react-core turns these off again through eslint-config-prettier.
  '@stylistic/indent': [2, 2, { SwitchCase: 1 }],
  '@stylistic/max-len': [2, 150],
  '@stylistic/key-spacing': [2, { mode: 'minimum' }],
  '@stylistic/semi': ['error', 'never', { beforeStatementContinuationChars: 'always' }],
  '@stylistic/comma-dangle': ['error', 'always-multiline'],
  // deprecated in @stylistic 6 for `list-style`, which also enforces line breaks inside brackets. kept until we want that
  '@stylistic/object-curly-spacing': ['error', 'always'],
  '@stylistic/array-bracket-spacing': ['error', 'never'],
  '@stylistic/space-before-blocks': 'error',
  '@stylistic/brace-style': 'error',
  '@stylistic/arrow-spacing': 'error',
  '@stylistic/keyword-spacing': 'error',
  '@stylistic/space-infix-ops': ['error', { int32Hint: true }],
  '@stylistic/rest-spread-spacing': 'error',
  '@stylistic/no-multi-spaces': 'error',
  '@stylistic/computed-property-spacing': 'error',
  '@stylistic/arrow-parens': ['error', 'as-needed'],
  '@stylistic/member-delimiter-style': ['error', { multiline: { delimiter: 'none' } }],

  '@typescript-eslint/explicit-function-return-type': 'off',
  '@typescript-eslint/no-use-before-define': 'off',
  '@typescript-eslint/no-explicit-any': 'off',
  '@typescript-eslint/explicit-member-accessibility': 'off',
  '@typescript-eslint/no-unused-vars': 'warn',

  // decrease level
  '@typescript-eslint/no-unsafe-argument': 'warn',
  '@typescript-eslint/no-unsafe-assignment': 'warn',
  '@typescript-eslint/no-unsafe-call': 'warn', // sometimes buggy for modules
  '@typescript-eslint/no-unsafe-member-access': 'warn',
  '@typescript-eslint/restrict-template-expressions': 'warn', // means any value at jsx
  '@typescript-eslint/no-misused-promises': 'warn',
  '@typescript-eslint/no-unsafe-return': 'warn',
  '@typescript-eslint/unbound-method': 'warn',
  '@typescript-eslint/no-floating-promises': 'warn',
  // was off as buggy: false positives on loosely typed thunks/dispatch, so warn only
  '@typescript-eslint/await-thenable': 'warn',

  // extra type-aware checks
  '@typescript-eslint/no-deprecated': 'warn',
  '@typescript-eslint/switch-exhaustiveness-check': ['warn', { considerDefaultExhaustiveForUnions: true }],
  '@typescript-eslint/prefer-optional-chain': 'warn',
  '@typescript-eslint/consistent-type-imports': 'warn',

  'import/order': [
    'error',
    {
      'newlines-between': 'never',
      groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
      alphabetize: {
        order: 'asc',
        caseInsensitive: false,
      },
    },
  ],
  'no-restricted-syntax': [
    'error',
    {
      selector: 'TSEnumDeclaration:not([const=true])',
      message: "Don't declare non-const enums",
    },
  ],

  // useless eslint rules
  'no-plusplus': 'off',
  'no-await-in-loop': 'off',
  radix: 'off',
  'no-continue': 'off',

  // ts conflict rules
  'max-classes-per-file': 'off',
}
