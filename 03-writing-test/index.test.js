import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum should add two positive numbers correctly', () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test('sum should add two negative numbers correctly', () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

test('sum should add positive and negative numbers correctly', () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 2);
});

test('sum should handle zero correctly', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});
