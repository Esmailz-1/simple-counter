const test = require("node:test");
const assert = require("node:assert");
const { increment, decrement } = require("./counter.js");

test("اختبار الزيادة", () => {
  assert.strictEqual(increment(0), 1);
  assert.strictEqual(increment(5), 6);
});

test("اختبار النقصان وعدم النزول تحت الصفر", () => {
  assert.strictEqual(decrement(5), 4);
  assert.strictEqual(decrement(0), 0);
});
