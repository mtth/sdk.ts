# Shared GitHub Actions

Use the same full commit SHA for external action and workflow references.
Use a branch while testing and replace it with the reviewed SHA before merging.
A tag such as v0.10.4 still points to the workflows at that release.
The test workflow loads setup from its own revision, including on pull requests.

## Test a caller

For avsc, pin pnpm in package.json and commit pnpm-lock.yaml. Keep Mocha in
the test script and make type checking a separate step. Replace SDK_SHA below.

```yaml
jobs:
  test:
    uses: mtth/sdk.ts/.github/workflows/test.yaml@SDK_SHA
    with:
      node-versions: '[22, 24, 26]'
      type-check-command: pnpm run check-types
```

* Omit `node-versions` for one job using the caller's mise environment.
  Otherwise pass a JSON array of Node versions. Quote ranges inside the array.
* Each job runs `pnpm run lint`, then `test-command` (default `pnpm test`),
  then `type-check-command` if supplied. Only pass trusted commands.
* `timeout-minutes` defaults to 3 per job.
* After checkout, standalone callers can use
  `mtth/sdk.ts/.github/actions/setup@SDK_SHA`. The optional `node-version`
  overrides mise. A pnpm `packageManager` pin takes precedence over mise's
  pnpm. Install always uses the frozen lockfile. Set `ignore-scripts: true`
  to skip lifecycle scripts. By default workspace prepare scripts run.

## Verification

[GitHub run 52674836541](https://github.com/mtth/sdk.ts/actions/runs/52674836541)
used pnpm 12.31.0 and frozen installs in all four jobs. The default SDK job
passed lint and Vitest on mise's Node 24.11.0. A CommonJS fixture passed ESLint,
Mocha and explicit `pnpm run check-types` on Node 22.24.0, 24.24.0 and 26.15.0.
The fixture tests the invocation without changing avsc.

GitHub PRs and release tags use the default invocation. Forgejo independently
tests PRs and main, versions packages, publishes to its own registry and syncs
releases to GitHub. Keep GitHub workflow changes on the mirror.

## npm releases

On a v-prefixed tag, ci.yaml tests the SDK and publishes only the three
standalone packages in its config matrix. They need no build or workspace
dependency rewriting. The runner sets the version from the tag. The Forgejo sync
hook sets the repository URL to the GitHub mirror for npm provenance.

For each of `@mtth/eslint-plugin`, `@mtth/prettier-typescript` and
`@mtth/tsconfig`, configure npm trusted publishing for GitHub Actions,
repository `mtth/sdk.ts`, workflow `ci.yaml`, no environment. Allow direct
publish. The workflow does not manage dist-tags or use NPM_TOKEN.

The separate publish-packages.yaml workflow remains available for callers
using a token and a custom publish command. SDK releases no longer call it.

[GitHub run 52675249342](https://github.com/mtth/sdk.ts/actions/runs/52675249342)
passed SDK tests and npm publish dry runs for exactly these three packages at
0.10.4. The dry run omitted OIDC permission and did not verify registry access.
