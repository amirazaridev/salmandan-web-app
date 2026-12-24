import { describe, expect, it, vi } from "vitest";

import {
  clearDraft,
  loadDraft,
  saveDraft,
  type SymptomDraft,
} from "@/features/symptoms/domain/draft";
import { dayKeyInTehran } from "@/shared/lib/date";

const DRAFT_KEY = "salmandan_symptom_draft_v1";

function makeDraft(overrides: Partial<SymptomDraft> = {}): SymptomDraft {
  return {
    date: dayKeyInTehran(),
    answers: { mood: "good", pain: "low" },
    currentId: "fatigue",
    phase: "questions",
    savedAt: Date.now(),
    ...overrides,
  };
}

describe("symptom draft storage", () => {
  it("saves and restores a draft for today", () => {
    const draft = makeDraft();
    saveDraft(draft);

    expect(loadDraft()).toEqual(draft);
  });

  it("clears a stored draft", () => {
    saveDraft(makeDraft());
    clearDraft();

    expect(window.localStorage.getItem(DRAFT_KEY)).toBeNull();
    expect(loadDraft()).toBeNull();
  });

  it("drops drafts from another day and clears storage", () => {
    saveDraft(makeDraft({ date: "2000-01-01" }));

    expect(loadDraft()).toBeNull();
    expect(window.localStorage.getItem(DRAFT_KEY)).toBeNull();
  });

  it("drops drafts older than 24 hours", () => {
    saveDraft(makeDraft({ savedAt: Date.now() - 25 * 60 * 60 * 1000 }));

    expect(loadDraft()).toBeNull();
  });

  it("returns null for corrupted JSON", () => {
    window.localStorage.setItem(DRAFT_KEY, "{not-json");

    expect(loadDraft()).toBeNull();
  });

  it("sanitizes unknown, blank, and disallowed answers", () => {
    window.localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(
        makeDraft({
          answers: {
            mood: "good",
            pain: "extreme",
            unknown: "yes",
            fatigue: "",
            sleep: "6to8",
            nausea: "no",
            nauseaSeverity: "high",
          },
        }),
      ),
    );

    expect(loadDraft()?.answers).toEqual({
      mood: "good",
      sleep: "6to8",
      nausea: "no",
    });
  });

  it("rejects drafts with an invalid phase", () => {
    window.localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ ...makeDraft(), phase: "done" }),
    );

    expect(loadDraft()).toBeNull();
  });

  it("swallows storage failures when saving or clearing", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });

    expect(() => saveDraft(makeDraft())).not.toThrow();
    expect(() => clearDraft()).not.toThrow();
  });

  it("returns null when reading storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });

    expect(loadDraft()).toBeNull();
  });
});
