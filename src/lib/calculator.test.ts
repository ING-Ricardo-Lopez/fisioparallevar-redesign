import assert from "node:assert/strict";
import { test } from "node:test";
import { calculate } from "./calculator.ts";

const base = { price: 25, clientsPerWeek: 8, newPrice: 40, investment: 97 };

test("monthly figures use 52 weeks spread over 12 months", () => {
  const r = calculate({ ...base, price: 30, clientsPerWeek: 12, newPrice: 60 });
  assert.equal(r.monthlyNow, 1560);
  assert.equal(r.monthlyNew, 3120);
  assert.equal(r.monthlyDifference, 1560);
});

test("sessions to recoup rounds up and uses the current price", () => {
  assert.equal(calculate(base).sessionsToRecoup, 4);
  assert.equal(calculate({ ...base, price: 97 }).sessionsToRecoup, 1);
});

test("clients for the same income rounds up", () => {
  assert.equal(calculate(base).clientsForSameIncome, 5);
  assert.equal(calculate({ ...base, newPrice: 30 }).clientsForSameIncome, 7);
});

test("a new price below the current one is treated as the current one", () => {
  const r = calculate({ ...base, newPrice: 10 });
  assert.equal(r.monthlyDifference, 0);
  assert.equal(r.clientsForSameIncome, base.clientsPerWeek);
});

test("rejects prices that cannot be divided by", () => {
  assert.throws(() => calculate({ ...base, price: 0 }), RangeError);
});
