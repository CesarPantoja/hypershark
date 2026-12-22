import { describe, expect, it } from "vitest";
import { demoProfile, DEMO_UPDATES } from "@/lib/demo";
import { FIELD_KEYS } from "@/lib/types";
describe("fictional demo profile", () => {
  it("keeps proposed information out of the profile until accepted", () => {
    const p = demoProfile(false);
    expect(p.customer.status).toBe("unexplored");
    expect(p.customer.value).toBe("");
  });
  it("labels accepted opportunity ideas as hypotheses, never validated evidence", () => {
    const p = demoProfile(true);
    for (const key of FIELD_KEYS) {
      if (DEMO_UPDATES[key]) expect(p[key].status).toBe("assumption");
      expect(p[key].status).not.toBe("evidence");
    }
    expect(p.solution.value).toBe("Personalized weekly meal plans and shopping lists.");
  });
});
