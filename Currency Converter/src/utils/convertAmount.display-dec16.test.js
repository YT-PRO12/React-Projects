import test from "node:test";
import assert from "node:assert/strict";
import { convertAmount } from "./convertAmount.js";

test("formats fractional and scientific-notation amounts to two decimals", () => {
  assert.equal(convertAmount(".5", 1), "0.50");
  assert.equal(convertAmount(" 1.25 ", 2), "2.50");
  assert.equal(convertAmount("1.2e2", 0.5), "60.00");
  assert.equal(convertAmount("+2.5E-1", 4), "1.00");
});

test("keeps small rounded values and zero stable", () => {
  assert.equal(convertAmount("0", 85.5), "0.00");
  assert.equal(convertAmount("0.005", 1), "0.01");
  assert.equal(convertAmount("0.004", 1), "0.00");
});