# Prettier configuration

Install the preset and Prettier as development dependencies.

```sh
pnpm add -D prettier@3 @mtth/prettier-typescript
```

Reference the preset in `package.json`.

```json
{
  "prettier": "@mtth/prettier-typescript"
}
```

Remove any top-level `parser` override when migrating. Prettier infers Babel
for JavaScript, TypeScript for `.ts` and `.d.ts`, and JSON for ordinary
`.json` files. For stdin pass `--stdin-filepath` with the original filename.
Run `pnpm exec prettier --check .` and review formatting changes separately.
