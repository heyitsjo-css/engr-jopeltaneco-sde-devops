import test from 'node:test';
import assert from 'node:assert/strict';
import { validateComponents } from '../server.mjs';

test('accepts package URLs and package coordinates', () => {
  assert.equal(validateComponents({ components: [{ purl: 'pkg:npm/qs@6.11.0' }]}).length, 1);
  assert.equal(validateComponents({ components: [{ name: 'qs', version: '6.11.0', ecosystem: 'npm' }]}).length, 1);
});

test('rejects oversized component sets and invalid identities', () => {
  assert.throws(() => validateComponents({ components: Array.from({ length: 501 }, () => ({ purl: 'pkg:npm/x@1.0.0' })) }));
  assert.throws(() => validateComponents({ components: [{ name: '<script>' }] }));
});
