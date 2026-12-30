# ESLint presets

Install the ESM flat configs and their peers as development dependencies.

```sh
pnpm add -D @mtth/eslint-plugin eslint@10 typescript@6
```

For TypeScript alone, keep the default export in `eslint.config.mjs`.

```javascript
import typescript from '@mtth/eslint-plugin';

export default typescript;
```

For JavaScript alone, use `export {javascript as default} from
'@mtth/eslint-plugin'`. Both presets include ESLint's recommended rules,
import sorting, unused import checks, style rules and generated file ignores.
Only the default adds the TypeScript parser, strict and stylistic rules and
explicit function return types (relaxed under `**/test/**/*.ts`).

## Mixed projects

Install `globals` as a devDependency. Scope each preset with `extends` in
`eslint.config.mjs` so the TypeScript parser and rules stay on TypeScript
files. Adjust the paths for your project.

```javascript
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
```

ESLint treats `.js` and `.mjs` as modules by default. Set `commonjs` for
Node files that use `require` and `module.exports`. Keep Mocha globals in
tests and browser globals in browser code so `no-undef` catches accidental
cross-environment references. For classic browser scripts set `sourceType`
to `script`. Run `pnpm exec eslint .` to check the resulting scopes.
