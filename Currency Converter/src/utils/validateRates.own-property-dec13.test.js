import test from "node:test";
import assert from "node:assert/strict";
import { validateRates } from "./validateRates.js";

test("rejects payload fields inherited from a prototype", () => {
  const inherited = Object.create({
    result: "success",
    base_code: "USD",
    rates: { USD: 1, INR: 87 },
  });
  assert.throws(() => validateRates(inherited, "USD"), /Currency response/);
});

test("accepts own fields and returns a detached rate map", () => {
  const payload = Object.assign(Object.create(null), {
    result: "success",
    base_code: "USD",
    rates: { USD: 1, INR: 87 },
  });
  const rates = validateRates(payload, "USD");
  assert.deepEqual(rates, { USD: 1, INR: 87 });
  assert.notStrictEqual(rates, payload.rates);
});
