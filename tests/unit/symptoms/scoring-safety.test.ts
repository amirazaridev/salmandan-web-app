import { describe, expect, it } from "vitest";

import {
  hasSafetyFlag,
  isSafetyAnswer,
} from "@/features/symptoms/domain/safety";
import { symptomScores } from "@/features/symptoms/domain/scoring";

describe("symptomScores", () => {
  it("returns zeros for an empty answer set", () => {
    expect(symptomScores({})).toEqual({ pain: 0, fatigue: 0, nausea: 0 });
  });

  it("maps severity values to a 0-10 scale", () => {
    expect(
      symptomScores({
        pain: "none",
        fatigue: "low",
        nausea: "yes",
        nauseaSeverity: "medium",
      }),
    ).toEqual({ pain: 0, fatigue: 2.5, nausea: 5 });

    expect(
      symptomScores({
        pain: "high",
        fatigue: "veryHigh",
        nausea: "yes",
        nauseaSeverity: "low",
      }),
    ).toEqual({ pain: 7.5, fatigue: 10, nausea: 2.5 });
  });

  it("only scores nausea when the patient reported nausea", () => {
    expect(symptomScores({ nausea: "no", nauseaSeverity: "veryHigh" })).toEqual(
      { pain: 0, fatigue: 0, nausea: 0 },
    );
    expect(symptomScores({ nauseaSeverity: "veryHigh" }).nausea).toBe(0);
  });

  it("ignores unknown or malformed values", () => {
    expect(symptomScores({ pain: "unknown", fatigue: "10" })).toEqual({
      pain: 0,
      fatigue: 0,
      nausea: 0,
    });
  });

  it("ignores Object prototype keys", () => {
    expect(
      symptomScores({
        pain: "toString",
        fatigue: "constructor",
        nausea: "yes",
        nauseaSeverity: "__proto__",
      }),
    ).toEqual({ pain: 0, fatigue: 0, nausea: 0 });
  });
});

describe("safety flags", () => {
  it("flags bleeding, falls, and self-harm answers", () => {
    expect(isSafetyAnswer("bleeding", "yes")).toBe(true);
    expect(isSafetyAnswer("fall", "yes")).toBe(true);
    expect(isSafetyAnswer("selfHarm", "yes")).toBe(true);
    expect(isSafetyAnswer("bleeding", "no")).toBe(false);
    expect(isSafetyAnswer("fall", "no")).toBe(false);
    expect(isSafetyAnswer("selfHarm", "no")).toBe(false);
  });

  it("flags severe vomiting counts", () => {
    expect(isSafetyAnswer("vomitingCount", "2")).toBe(true);
    expect(isSafetyAnswer("vomitingCount", "3+")).toBe(true);
    expect(isSafetyAnswer("vomitingCount", "1")).toBe(false);
  });

  it("flags high breathlessness severity", () => {
    expect(isSafetyAnswer("breathlessnessSeverity", "high")).toBe(true);
    expect(isSafetyAnswer("breathlessnessSeverity", "veryHigh")).toBe(true);
    expect(isSafetyAnswer("breathlessnessSeverity", "medium")).toBe(false);
    expect(isSafetyAnswer("breathlessnessSeverity", "low")).toBe(false);
  });

  it("does not flag unrelated questions or empty answers", () => {
    expect(isSafetyAnswer("mood", "veryBad")).toBe(false);
    expect(isSafetyAnswer("bleeding", null)).toBe(false);
    expect(isSafetyAnswer("unknown", "yes")).toBe(false);
  });

  it("aggregates flags across all answers", () => {
    expect(hasSafetyFlag({})).toBe(false);
    expect(hasSafetyFlag({ mood: "bad", bleeding: "no" })).toBe(false);
    expect(hasSafetyFlag({ mood: "bad", fall: "yes" })).toBe(true);
    expect(hasSafetyFlag({ vomiting: "yes", vomitingCount: "2" })).toBe(true);
  });
});
