import { emptyProfile } from "./data";
import type { FieldKey, Profile, ProfileField } from "./types";

export const DEMO_UPDATES: Partial<Record<FieldKey, ProfileField>> = {
  customer: {
    value: "Busy professional women who already spend money on convenience food.",
    status: "assumption",
  },
  problem: { value: "Recurring decision fatigue around meals.", status: "assumption" },
  solution: { value: "Personalized weekly meal plans and shopping lists.", status: "assumption" },
  revenue: { value: "Monthly subscription.", status: "assumption" },
  assumptions: {
    value: "Customers will pay to have the weekly meal decision removed.",
    status: "assumption",
  },
};
export function demoProfile(accepted: boolean): Profile {
  const p = emptyProfile("Nourish");
  return accepted ? { ...p, ...DEMO_UPDATES } : p;
}
