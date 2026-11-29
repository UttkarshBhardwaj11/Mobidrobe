import { describe, expect, it } from "vitest";
import { needsOccasion } from "./conversation";

describe("stylist occasion clarification", () => {
  it("asks the occasion for what should I wear today", () => {
    expect(needsOccasion([{ role: "user", content: "What should I wear today?" }])).toBe(true);
  });

  it("does not treat tonight as an occasion", () => {
    expect(needsOccasion([{ role: "user", content: "What should I wear tonight?" }])).toBe(true);
  });

  it("uses an occasion supplied in the request", () => {
    expect(needsOccasion([{ role: "user", content: "What should I wear today for a wedding?" }])).toBe(false);
  });

  it("uses the user's occasion from the conversation", () => {
    expect(needsOccasion([
      { role: "user", content: "I'm going to the office" },
      { role: "assistant", content: "Let's find a look." },
      { role: "user", content: "What should I wear today?" },
    ])).toBe(false);
  });

  it("does not mistake an assistant's suggested occasions for the user's choice", () => {
    expect(needsOccasion([
      { role: "assistant", content: "Is this for work, a party, or a wedding?" },
      { role: "user", content: "Suggest an outfit for today" },
    ])).toBe(true);
  });
});