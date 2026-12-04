const test = require('node:test');
const assert = require('node:assert');
const { example } = require('../src/example');

test('example logs a greeting', () => {
  const logs = [];
  example({ logger: { log: (...args) => logs.push(args) } });
  assert.deepStrictEqual(logs, [['hello world']]);
});
