import test from "node:test";
import assert from "node:assert/strict";
import { validateRates } from "./validateRates.js";

test("validates only own enumerable rate entries", () => {
  const rates = Object.create({ USD: 1, INHERITED: 99 });
  rates.EUR = 1;
  rates.GBP = 0.79;
  const payload = { result: "success", base_code: "EUR", rates };
  assert.deepEqual(validateRates(payload, "EUR"), { EUR: 1, GBP: 0.79 });
});

test("does not accept an inherited base-currency rate", () => {
  const rates = Object.create({ EUR: 1 });
  rates.USD = 1.08;
  assert.throws(
    () => validateRates({ result: "success", base_code: "EUR", rates }, "EUR"),
    /base rate is invalid/,
  );
});