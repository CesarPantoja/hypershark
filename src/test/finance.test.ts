import { describe, expect, it } from "vitest";

import { computeFinance } from "@/lib/finance";

describe("computeFinance", () => {
  it("calculates revenue, contribution, operating result and break-even", () => {
    const r = computeFinance({ price: 40, customers: 50, fixed: 600, variable: 10 });
    expect(r.revenue).toBe(2000);
    expect(r.contribution).toBe(30);
    expect(r.operatingResult).toBe(900);
    expect(r.breakEvenCustomers).toBe(20);
    expect(r.nonPositiveContribution).toBe(false);
  });

  it("rounds break-even up to a whole customer", () => {
    expect(computeFinance({ price: 39, customers: 0, fixed: 600, variable: 9 }).breakEvenCustomers).toBe(20);
    expect(computeFinance({ price: 39, customers: 0, fixed: 610, variable: 9 }).breakEvenCustomers).toBe(21);
  });

  it("flags nonpositive contribution and gives no break-even", () => {
    const zero = computeFinance({ price: 10, customers: 30, fixed: 500, variable: 10 });
    expect(zero.nonPositiveContribution).toBe(true);
    expect(zero.breakEvenCustomers).toBeNull();
    const negative = computeFinance({ price: 8, customers: 30, fixed: 500, variable: 10 });
    expect(negative.nonPositiveContribution).toBe(true);
    expect(negative.operatingResult).toBe(-560);
  });
});
