const { isPrime } = require("./index");
const assert = require("node:assert/strict");

assert.strictEqual(isPrime(1), false);
assert.strictEqual(isPrime(2), true);
assert.strictEqual(isPrime(3), true);
assert.strictEqual(isPrime(4), false);
assert.strictEqual(isPrime(5), true);
assert.strictEqual(isPrime(6), false);
assert.strictEqual(isPrime(7), true);
assert.strictEqual(isPrime(8), false);
assert.strictEqual(isPrime(9), false);
assert.strictEqual(isPrime(10), false);