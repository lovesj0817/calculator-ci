import test from 'node:test';
import assert from 'node:assert/strict';
import {
    add,
    subtract,
    multiply,
    divide
} from '../src/calculator.js';

test('adds positive numbers', () => {
    assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
    assert.equal(add(-2, 1), -1);
});

test('adds two negative numbers', () => {
    assert.equal(add(-3, -5), -8);
});

test('subtracts positive numbers', () => {
    assert.equal(subtract(10, 4), 6);
});

test('subtracts negative numbers', () => {
    assert.equal(subtract(5, -3), 8);
});

test('subtracts from negative numbers', () => {
    assert.equal(subtract(-5, 3), -8);
});

test('multiplies positive numbers', () => {
    assert.equal(multiply(4, 3), 12);
});

test('multiplies negative numbers', () => {
    assert.equal(multiply(-4, 3), -12);
});

test('divides numbers', () => {
    assert.equal(divide(-5, 2), -2.5);
});

test('division by zero throws error', () => {
    assert.throws(() => divide(5, 0), RangeError);
});