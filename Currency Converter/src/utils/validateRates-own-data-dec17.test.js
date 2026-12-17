import test from "node:test";
import assert from "node:assert/strict";
import { validateRates } from "./validateRates.js";

test("accepts a null-prototype rate dictionary with an exact base rate", () => {
  const rates = Object.assign(Object.create(null), { USD: 1, EUR: 0.92, INR: 83.1 });
  assert.deepEqual(validateRates({ result: "success", base_code: "USD", rates }, "USD"), {
    USD: 1, EUR: 0.92, INR: 83.1,
  });
});

test("filters malformed currency codes and nonpositive rate entries", () => {
  const payload = { result: "success", base_code: "USD", rates: {
    USD: 1, EUR: 0.9, lowercase: 2, ABC: 0, DEF: -1, GHI: Number.NaN,
  }};
  assert.deepEqual(validateRates(payload, "USD"), { USD: 1, EUR: 0.9 });
});