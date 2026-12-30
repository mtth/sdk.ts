import encode from './index';

const _output: Buffer = encode('ok');
// @ts-expect-error Only strings can be encoded.
encode(42);
