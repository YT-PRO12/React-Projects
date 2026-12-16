import test from "node:test";
import assert from "node:assert/strict";
import { convertAmount } from "./convertAmount.js";

test("rejects values whose converted amount overflows finite numbers", () => {
  assert.throws(() => convertAmount("10", Number.MAX_VALUE), /Exchange rates are unavailable/);
  assert.throws(() => convertAmount("1e308", 10), /too large/);
});

test("rejects the first amount outside the fixed-decimal formatting range", () => {
  assert.throws(() => convertAmount("1e21", 1), /too large/);
  assert.throws(() => convertAmount("1e20", 10), /too large/);
});

test("accepts a large finite result below the formatting ceiling", () => {
  assert.equal(convertAmount("1e20", 1), "100000000000000000000.00");
});