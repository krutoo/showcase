import preset from '@krutoo/presets/eslint';
import { defineConfig } from 'eslint/config';

const config = defineConfig([
  ...preset,

  // Basics
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // React
  {
    rules: {
      '@eslint-react/static-components': 'off',

      // because of support React 17-18
      '@eslint-react/no-context-provider': 'off',
      '@eslint-react/no-forward-ref': 'off',
    },
  },

  // JSDoc
  {
    rules: {
      'jsdoc/require-jsdoc': 'off',
    },
  },
]);

export default config;
