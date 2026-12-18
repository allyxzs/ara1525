import { test } from "node:test";
import assert from "node:assert/strict";
import { compute } from "../src/core.ts";
import { DEMO_INPUT } from "../src/demo.ts";
test("demo estimate is internally consistent", () => {
  const r = compute(DEMO_INPUT);
  assert.equal(r.totalChildExpenses, 4200); assert.equal(r.perChildExpenses, 2100);
  assert.ok(Math.abs(r.payerIncomeSharePct - 61.54) < 0.01);
  assert.equal(r.guidelinePct, 25); assert.equal(r.guidelineEstimate, 1600);
  assert.ok(r.range.low <= r.recommendedMonthly && r.recommendedMonthly <= r.range.high);
});
test("more children raises guideline pct, capped at 35", () => {
  assert.equal(compute({...DEMO_INPUT, children: 1}).guidelinePct, 20);
  assert.equal(compute({...DEMO_INPUT, children: 6}).guidelinePct, 35);
});
test("direct payments and custody time reduce the estimate", () => {
  const base = compute(DEMO_INPUT).expenseShareEstimate;
  assert.ok(compute({...DEMO_INPUT, directPayments: 900}).expenseShareEstimate < base);
  assert.ok(compute({...DEMO_INPUT, custodySharePayerPct: 50}).expenseShareEstimate < base);
});
test("validation rejects bad input", () => {
  assert.throws(() => compute({...DEMO_INPUT, children: 0}));
  assert.throws(() => compute({...DEMO_INPUT, payerIncome: -1}));
  assert.throws(() => compute({...DEMO_INPUT, custodySharePayerPct: 101}));
});
test("zero incomes fall back to 50/50 share, never negative", () => {
  const r = compute({...DEMO_INPUT, payerIncome: 0, otherIncome: 0, directPayments: 99999});
  assert.equal(r.payerIncomeSharePct, 50); assert.ok(r.recommendedMonthly >= 0);
});
