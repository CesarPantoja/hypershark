import type { FinanceInputs } from "./types";

export interface FinanceResult {
  revenue: number;
  contribution: number;
  operatingResult: number;
  /** Customers needed to cover fixed costs; null when contribution is not positive. */
  breakEvenCustomers: number | null;
  nonPositiveContribution: boolean;
}

export function computeFinance({ price, customers, fixed, variable }: FinanceInputs): FinanceResult {
  const revenue = price * customers;
  const contribution = price - variable;
  const operatingResult = contribution * customers - fixed;
  const nonPositiveContribution = contribution <= 0;
  const breakEvenCustomers = nonPositiveContribution ? null : Math.ceil(fixed / contribution);
  return { revenue, contribution, operatingResult, breakEvenCustomers, nonPositiveContribution };
}
