import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('sum should return correct sum for two positive numbers', () => {
  const result = sum(5, 10);
  assert.strictEqual(result, 15);
});

test('sum should return correct sum when both numbers are zero', () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

test('sum should return correct sum when one number is zero', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test('sum should return 0 when first parameter is negative', () => {
  const result = sum(-5, 10);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when second parameter is negative', () => {
  const result = sum(5, -10);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when both parameters are negative', () => {
  const result = sum(-5, -10);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when first parameter is not a number', () => {
  const result = sum('5', 10);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when second parameter is not a number', () => {
  const result = sum(5, '10');
  assert.strictEqual(result, 0);
});

test('sum should return 0 when both parameters are not numbers', () => {
  const result = sum('5', '10');
  assert.strictEqual(result, 0);
});

test('sum should return 0 when first parameter is null', () => {
  const result = sum(null, 10);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when second parameter is undefined', () => {
  const result = sum(5, undefined);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when parameters are boolean', () => {
  const result = sum(true, false);
  assert.strictEqual(result, 0);
});

test('sum should return 0 when parameters are objects', () => {
  const result = sum({}, {});
  assert.strictEqual(result, 0);
});

test('sum should return 0 when parameters are arrays', () => {
  const result = sum([], []);
  assert.strictEqual(result, 0);
});
