// @ts-check

import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint, { parser } from 'typescript-eslint';

export default defineConfig({
  files: ['**/*.{js,ts}'],
  extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
  languageOptions: {
    parserOptions: {
      projectService: true,
    }
  },
  rules: {
    "semi": ["error", "always"]  
  }
});