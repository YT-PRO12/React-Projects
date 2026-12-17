import test from "node:test";
import assert from "node:assert/strict";
import { convertAmount } from "./convertAmount.js";

test("accepts trimmed decimal notation while retaining fixed precision", () => {
  assert.equal(convertAmount(" 001.50 ", 2), "3.00");
  assert.equal(convertAmount(".25", 4), "1.00");
  assert.equal(convertAmount("5.", 1.5), "7.50");
});

test("rejects signed negatives and JavaScript numeric prefixes", () => {
  for (const value of ["-1", "-0.01", "0x10", "0b10", "0o10", "1_000", ""]) {
    assert.throws(() => convertAmount(value, 1), /valid, non-negative amount/);
  }
});