const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expo,
  { ignores: ['.expo/*', 'dist/*', 'android/*', 'ios/*'] },
  {
    files: ['src/**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          // Avatar and the onboarding art take pixel sizes; everything else sized this way is an icon.
          selector: "JSXOpeningElement:not([name.name=/^(Avatar|Photo)$/]) > JSXAttribute[name.name='size'] > JSXExpressionContainer > Literal",
          message: 'Use an icon.size token (shared/theme) instead of a raw icon size.',
        },
      ],
    },
  },
  {
    // jest.mock factories are hoisted above imports, so they must load modules with require().
    files: ['jest.setup.ts', 'src/**/*.test.{ts,tsx}'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
]);
