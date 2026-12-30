# TypeScript configuration

Install the preset, TypeScript and the Node types for your runtime.

```sh
pnpm add -D @mtth/tsconfig typescript@6 @types/node@24
```

Use `"extends": "@mtth/tsconfig"` in a library's `tsconfig.json`. The base
enables strict checks, composite builds and declarations, with Node16 module
resolution and an ES2021 target. Set source and output paths locally.

## Declaration tests

For a JavaScript library with hand-written declarations, place the following
`tsconfig.json` at the project root. Include declarations and their TypeScript
usage tests. Keep the JavaScript runtime out of the compilation.

```json
{
  "extends": "@mtth/tsconfig",
  "compilerOptions": {
    "composite": false,
    "noEmit": true,
    "skipLibCheck": false
  },
  "include": ["types/**/*.ts"]
}
```

Run `pnpm exec tsc -p .`. Disabling `skipLibCheck` checks declaration bodies.
Use `@ts-expect-error` for calls the API must reject. Add `"mocha"` to a local
`"types": ["node", "mocha"]` only if these tests use Mocha globals, and
install `@types/mocha` in that case. Reserve
`@mtth/tsconfig/tsconfig.vitest.json` for Vitest suites.
