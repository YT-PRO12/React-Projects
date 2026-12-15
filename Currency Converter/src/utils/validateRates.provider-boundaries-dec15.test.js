import test from "node:test";
import assert from "node:assert/strict";
import { validateRates } from "./validateRates.js";

test("omits malformed, nonfinite, and nonpositive rate values", () => {
  const rates = { EUR: 1, USD: 1.08, JPY: 0, GBP: -1, CAD: NaN, AUD: Infinity, INR: "90", lower: 2 };
  assert.deepEqual(validateRates({ result: "success", base_code: "EUR", rates }, "EUR"), { EUR: 1, USD: 1.08 });
});

test("rejects missing, array, and wrong-base payload shapes", () => {
  for (const payload of [null, [], {}, { result: "success", base_code: "USD", rates: { USD: 1 } },
    { result: "success", base_code: "EUR", rates: [] }]) {
    assert.throws(() => validateRates(payload, "EUR"), /Currency response is unavailable/);
  }
});