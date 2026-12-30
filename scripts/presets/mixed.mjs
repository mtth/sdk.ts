import typescript, {javascript} from '@mtth/eslint-plugin';
import {defineConfig} from 'eslint/config';
import globals from 'globals';

export default defineConfig(
  {files: ['**/*.{js,cjs,mjs}'], extends: [javascript]},
  {files: ['**/*.{ts,tsx,cts,mts}'], extends: [typescript]},
  {
    files: ['{lib,test}/**/*.{js,cjs}'],
    languageOptions: {sourceType: 'commonjs', globals: globals.node},
  },
  {
    files: ['test/**/*.js'],
    languageOptions: {globals: globals.mocha},
  },
  {
    files: ['browser/**/*.js'],
    languageOptions: {globals: globals.browser},
  }
);
