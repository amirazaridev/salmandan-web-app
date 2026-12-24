import { describe, expect, it } from "vitest";

import {
  BASE_QUESTION_IDS,
  FIRST_QUESTION_ID,
  QUESTION_DEFINITIONS,
  QUESTION_IDS,
  baseIdOf,
  buildSteps,
  expectedQuestionIds,
  getOptionLabel,
  isAllowedAnswer,
  isKnownQuestionId,
  pruneFollowUpAnswers,
} from "@/features/symptoms/domain/questions";

describe("question catalog", () => {
  it("knows base and follow-up question ids", () => {
    expect(isKnownQuestionId("mood")).toBe(true);
    expect(isKnownQuestionId("nauseaSeverity")).toBe(true);
    expect(isKnownQuestionId("unknown")).toBe(false);
    expect(isKnownQuestionId("")).toBe(false);
  });

  it("starts from the first base question", () => {
    expect(FIRST_QUESTION_ID).toBe("mood");
    expect(BASE_QUESTION_IDS).toHaveLength(16);
    expect(QUESTION_IDS).toHaveLength(20);
  });

  it("maps follow-up ids back to their base question", () => {
    expect(baseIdOf("nauseaSeverity")).toBe("nausea");
    expect(baseIdOf("newSymptomDetail")).toBe("newSymptom");
    expect(baseIdOf("pain")).toBe("pain");
  });
});

describe("isAllowedAnswer", () => {
  it("accepts only catalog values for choice questions", () => {
    expect(isAllowedAnswer("pain", "high")).toBe(true);
    expect(isAllowedAnswer("pain", "extreme")).toBe(false);
    expect(isAllowedAnswer("mood", "good")).toBe(true);
    expect(isAllowedAnswer("mood", "great")).toBe(false);
  });

  it("validates free-text answers by length", () => {
    expect(isAllowedAnswer("newSymptomDetail", "سردرد خفیف")).toBe(true);
    expect(isAllowedAnswer("newSymptomDetail", "a".repeat(500))).toBe(true);
    expect(isAllowedAnswer("newSymptomDetail", "a".repeat(501))).toBe(false);
    expect(isAllowedAnswer("newSymptomDetail", "   ")).toBe(false);
    expect(isAllowedAnswer("newSymptomDetail", "")).toBe(false);
  });

  it("rejects unknown and Object prototype keys", () => {
    for (const key of [
      "unknown",
      "toString",
      "constructor",
      "__proto__",
      "hasOwnProperty",
    ]) {
      expect(isKnownQuestionId(key)).toBe(false);
      expect(isAllowedAnswer(key, "x")).toBe(false);
    }
  });
});

describe("expectedQuestionIds", () => {
  it("expects every base question when nothing is answered", () => {
    expect(expectedQuestionIds({})).toEqual([...BASE_QUESTION_IDS]);
  });

  it("adds required follow-ups only when the base answer is yes", () => {
    expect(expectedQuestionIds({ nausea: "yes" })).toHaveLength(17);
    expect(expectedQuestionIds({ nausea: "yes" })).toContain("nauseaSeverity");
    expect(expectedQuestionIds({ nausea: "no" })).toHaveLength(16);
    expect(expectedQuestionIds({ nausea: "no" })).not.toContain(
      "nauseaSeverity",
    );
    expect(
      expectedQuestionIds({ vomiting: "yes", breathlessness: "yes" }),
    ).toHaveLength(18);
  });

  it("skips optional follow-ups", () => {
    const expected = expectedQuestionIds({ newSymptom: "yes" });

    expect(expected).toHaveLength(16);
    expect(expected).not.toContain("newSymptomDetail");
  });
});

describe("pruneFollowUpAnswers", () => {
  it("removes follow-up answers whose base is not yes", () => {
    const pruned = pruneFollowUpAnswers({
      nausea: "no",
      nauseaSeverity: "high",
      vomiting: "yes",
      vomitingCount: "2",
    });

    expect(pruned).toEqual({
      nausea: "no",
      vomiting: "yes",
      vomitingCount: "2",
    });
  });

  it("returns a new object without mutating the input", () => {
    const answers = { nausea: "no", nauseaSeverity: "low" };
    const pruned = pruneFollowUpAnswers(answers);

    expect(pruned).not.toBe(answers);
    expect(answers.nauseaSeverity).toBe("low");
  });
});

describe("buildSteps", () => {
  it("inserts follow-ups right after their base question", () => {
    const steps = buildSteps({ nausea: "yes" });
    const ids = steps.map((step) => step.id);

    expect(ids).toHaveLength(17);
    const nauseaIndex = ids.indexOf("nausea");
    expect(ids[nauseaIndex + 1]).toBe("nauseaSeverity");
    expect(ids[nauseaIndex + 2]).toBe("vomiting");
  });

  it("omits follow-ups when the base is not yes", () => {
    const ids = buildSteps({ nausea: "no" }).map((step) => step.id);

    expect(ids).toHaveLength(16);
    expect(ids).not.toContain("nauseaSeverity");
  });
});

describe("getOptionLabel", () => {
  it("returns the option label for a chosen value", () => {
    expect(getOptionLabel(QUESTION_DEFINITIONS.mood, "good")).toBe("خوب");
  });

  it("handles empty values for choice and text questions", () => {
    expect(getOptionLabel(QUESTION_DEFINITIONS.mood, null)).toBe("—");
    expect(getOptionLabel(QUESTION_DEFINITIONS.mood, "")).toBe("—");
    expect(getOptionLabel(QUESTION_DEFINITIONS.newSymptomDetail, "")).toBe(
      "بدون توضیح",
    );
  });

  it("returns the raw text for text answers and a dash for unknown values", () => {
    expect(
      getOptionLabel(QUESTION_DEFINITIONS.newSymptomDetail, "سردرد خفیف"),
    ).toBe("سردرد خفیف");
    expect(getOptionLabel(QUESTION_DEFINITIONS.mood, "unknown")).toBe("—");
  });
});
