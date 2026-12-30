import assert from 'node:assert/strict';
import {ESLint} from 'eslint';
import prettier from 'prettier';

const eslint = new ESLint({overrideConfigFile: 'mixed.mjs'});

async function rules(filePath, source) {
  const [result] = await eslint.lintText(source, {filePath});
  return result.messages.map((message) => message.ruleId).sort();
}

assert.deepEqual(
  await rules('lib/index.js', "module.exports = require('node:fs');"),
  []
);
assert.deepEqual(
  await rules('test/index.js', "describe('suite', () => {});"),
  []
);
assert.deepEqual(await rules('browser/index.js', 'window.focus();'), []);
assert.deepEqual(await rules('lib/bad.cjs', 'var x = window;'), [
  'no-undef',
  'no-var',
  'unused-imports/no-unused-vars',
]);
assert.deepEqual(await rules('index.ts', 'export function f() {}'), [
  '@typescript-eslint/explicit-function-return-type',
]);
assert.deepEqual(await rules('test/index.ts', 'export function f() {}'), []);
assert.deepEqual(await rules('index.ts', "require('node:fs');"), [
  '@typescript-eslint/no-require-imports',
]);
assert.ok(await eslint.isPathIgnored('lib/example.gen.js'));
assert.ok(await eslint.isPathIgnored('.gen/example.ts'));

for (const [filepath, parser, input, expected] of [
  ['index.js', 'babel', 'module.exports="ok"', "module.exports = 'ok';"],
  [
    'types/index.d.ts',
    'typescript',
    'export type T=string',
    'export type T = string;',
  ],
  ['data.json', 'json', '{"n":1}', '{"n": 1}'],
]) {
  const config = await prettier.resolveConfig(filepath);
  assert.equal(config.parser, undefined);
  assert.equal((await prettier.getFileInfo(filepath)).inferredParser, parser);
  assert.equal(
    await prettier.format(input, {...config, filepath}),
    expected + '\n'
  );
}
