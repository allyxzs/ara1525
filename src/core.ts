// Child support estimator: expense-share vs income-guideline, transparent formulas.
export function compute(input: any): any {
  const num = (k: string): number => { const v = Number(input?.[k] ?? 0); if (!Number.isFinite(v) || v < 0) throw new Error(k + " must be a number >= 0"); return v; };
  const payerIncome = num("payerIncome"), otherIncome = num("otherIncome");
  const children = Math.floor(num("children"));
  if (children < 1) throw new Error("children must be >= 1");
  const custody = num("custodySharePayerPct"); if (custody > 100) throw new Error("custodySharePayerPct must be <= 100");
  const direct = num("directPayments");
  const cats: any = {housing: num("housing"), food: num("food"), school: num("school"), health: num("health"), transport: num("transport"), other: num("otherExpenses")};
  const totalExpenses = Object.values(cats).reduce((s: number, v: any) => s + v, 0);
  const combined = payerIncome + otherIncome;
  const payerSharePct = combined > 0 ? 100 * payerIncome / combined : 50;
  const custodyCredit = totalExpenses * (custody / 100) * 0.5;
  const expenseEstimate = Math.max(0, totalExpenses * payerSharePct / 100 - custodyCredit - direct);
  const guidelinePct = [0, 20, 25, 30, 35][Math.min(children, 4)];
  const guidelineEstimate = Math.max(0, payerIncome * guidelinePct / 100 - direct);
  const r2 = (v: number): number => Math.round(v * 100) / 100;
  const recommended = r2((expenseEstimate + guidelineEstimate) / 2);
  return {
    input, children, totalChildExpenses: r2(totalExpenses), perChildExpenses: r2(totalExpenses / children),
    combinedIncome: r2(combined), payerIncomeSharePct: r2(payerSharePct),
    expenseShareEstimate: r2(expenseEstimate), guidelinePct, guidelineEstimate: r2(guidelineEstimate),
    recommendedMonthly: recommended,
    range: {low: r2(Math.min(expenseEstimate, guidelineEstimate)), high: r2(Math.max(expenseEstimate, guidelineEstimate))},
    custodyCredit: r2(custodyCredit), directPayments: direct,
    expenseBreakdown: Object.entries(cats).map(([label, value]: any) => ({label, value, pct: totalExpenses ? r2(100 * value / totalExpenses) : 0})),
    bars: Object.entries(cats).map(([label, value]: any) => ({label, value})),
    notes: ["Expense-share: total expenses x payer income share, minus half the custody-time share of expenses, minus direct payments.",
      "Guideline: 20/25/30/35% of payer income for 1/2/3/4+ children (illustrative), minus direct payments.",
      "Planning estimate only, not legal advice; a judge, mediator or lawyer sets any real amount."],
  };
}
