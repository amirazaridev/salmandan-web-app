import { act, renderHook, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { saveDraft } from "@/features/symptoms/domain/draft";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import {
  useSymptomFlow,
  type SymptomFlow,
} from "@/features/symptoms/hooks/use-symptom-flow";
import { SYMPTOM_MESSAGES } from "@/shared/constants/messages";
import { dayKeyInTehran } from "@/shared/lib/date";

const mocks = vi.hoisted(() => ({
  replace: vi.fn(),
  refresh: vi.fn(),
  saveSymptomsAction: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace, refresh: mocks.refresh }),
}));

vi.mock("@/features/symptoms/actions/save-symptoms", () => ({
  saveSymptomsAction: mocks.saveSymptomsAction,
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const DRAFT_KEY = "salmandan_symptom_draft_v1";

function renderFlow(
  initialAnswers: Record<string, string> = {},
  alreadyRecorded = false,
) {
  return renderHook(() => useSymptomFlow({ initialAnswers, alreadyRecorded }));
}

function answerAndNext(result: { current: SymptomFlow }, value: string) {
  act(() => {
    result.current.answer(value);
  });
  act(() => {
    result.current.next();
  });
}

function reachNausea(result: { current: SymptomFlow }) {
  answerAndNext(result, "good"); // mood
  answerAndNext(result, "low"); // pain
  answerAndNext(result, "low"); // fatigue
  answerAndNext(result, "6to8"); // sleep
  answerAndNext(result, "calm"); // emotional
}

beforeEach(() => {
  mocks.saveSymptomsAction.mockReset();
  mocks.replace.mockReset();
  mocks.refresh.mockReset();
});

describe("useSymptomFlow navigation", () => {
  it("starts on the first question with continue disabled", () => {
    const { result } = renderFlow();

    expect(result.current.phase).toBe("questions");
    expect(result.current.current.id).toBe("mood");
    expect(result.current.questionNumber).toBe(1);
    expect(result.current.totalQuestions).toBe(16);
    expect(result.current.canContinue).toBe(false);
  });

  it("enables continue after answering and moves forward", () => {
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    expect(result.current.canContinue).toBe(true);

    act(() => {
      result.current.next();
    });
    expect(result.current.current.id).toBe("pain");
    expect(result.current.questionNumber).toBe(2);
  });

  it("inserts a follow-up question after a yes answer and prunes it on no", () => {
    const { result } = renderFlow();
    reachNausea(result);

    expect(result.current.current.id).toBe("nausea");

    act(() => {
      result.current.answer("yes");
    });
    expect(result.current.steps.map((step) => step.id)).toContain(
      "nauseaSeverity",
    );

    act(() => {
      result.current.next();
    });
    expect(result.current.current.id).toBe("nauseaSeverity");

    act(() => {
      result.current.answer("high");
    });
    act(() => {
      result.current.next();
    });
    expect(result.current.current.id).toBe("vomiting");

    act(() => {
      result.current.back();
    });
    expect(result.current.current.id).toBe("nauseaSeverity");
    act(() => {
      result.current.back();
    });
    expect(result.current.current.id).toBe("nausea");

    act(() => {
      result.current.answer("no");
    });
    expect(result.current.steps.map((step) => step.id)).not.toContain(
      "nauseaSeverity",
    );
    expect(result.current.answers).not.toHaveProperty("nauseaSeverity");

    act(() => {
      result.current.next();
    });
    expect(result.current.current.id).toBe("vomiting");
  });

  it("opens on the summary screen for an already recorded day", () => {
    const { result } = renderFlow({ mood: "good" }, true);

    expect(result.current.phase).toBe("summary");
    expect(result.current.isEditing).toBe(true);
  });
});

describe("useSymptomFlow draft persistence", () => {
  it("restores a saved draft for today", () => {
    saveDraft({
      date: dayKeyInTehran(),
      answers: { mood: "good", pain: "low" },
      currentId: "pain",
      phase: "questions",
      savedAt: Date.now(),
    });

    const { result } = renderFlow();

    expect(result.current.current.id).toBe("pain");
    expect(result.current.answers).toEqual({ mood: "good", pain: "low" });
    expect(result.current.phase).toBe("questions");
  });

  it("restores a draft saved on the summary screen", () => {
    saveDraft({
      date: dayKeyInTehran(),
      answers: { mood: "good" },
      currentId: "mood",
      phase: "summary",
      savedAt: Date.now(),
    });

    const { result } = renderFlow();

    expect(result.current.phase).toBe("summary");
  });

  it("autosaves the draft after answering", async () => {
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });

    await waitFor(() => {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      expect(raw).not.toBeNull();
      expect(JSON.parse(raw ?? "{}")).toMatchObject({
        date: dayKeyInTehran(),
        answers: { mood: "good" },
        currentId: "mood",
        phase: "questions",
      });
    });
  });
});

describe("useSymptomFlow submit", () => {
  const record: SymptomRecordDTO = {
    id: 1,
    date: "2026-12-16",
    answers: { mood: "good" },
    pain: 0,
    fatigue: 0,
    nausea: 0,
    safetyFlag: false,
  };

  it("moves to the done phase, clears the draft, and refreshes", async () => {
    mocks.saveSymptomsAction.mockResolvedValue({
      ok: true,
      data: record,
      message: SYMPTOM_MESSAGES.saved,
    });
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    await act(async () => {
      await result.current.submit();
    });

    expect(mocks.saveSymptomsAction).toHaveBeenCalledWith({ mood: "good" });
    expect(result.current.phase).toBe("done");
    expect(result.current.record).toEqual(record);
    expect(mocks.refresh).toHaveBeenCalled();
    expect(window.localStorage.getItem(DRAFT_KEY)).toBeNull();
  });

  it("stays on the flow and shows the error message on failure", async () => {
    mocks.saveSymptomsAction.mockResolvedValue({
      ok: false,
      message: "ثبت انجام نشد",
    });
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.phase).toBe("questions");
    expect(toast.error).toHaveBeenCalledWith("ثبت انجام نشد");
    expect(mocks.refresh).not.toHaveBeenCalled();
  });

  it("jumps back to the first invalid question", async () => {
    mocks.saveSymptomsAction.mockResolvedValue({
      ok: false,
      message: SYMPTOM_MESSAGES.invalidAnswers,
      errors: { pain: SYMPTOM_MESSAGES.invalidAnswer },
    });
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.phase).toBe("questions");
    expect(result.current.current.id).toBe("pain");
  });

  it("redirects to login when unauthorized", async () => {
    mocks.saveSymptomsAction.mockResolvedValue({
      ok: false,
      unauthorized: true,
      message: "expired",
    });
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    await act(async () => {
      await result.current.submit();
    });

    expect(mocks.replace).toHaveBeenCalledWith("/login");
    expect(result.current.phase).toBe("questions");
  });

  it("handles a rejected action call", async () => {
    mocks.saveSymptomsAction.mockRejectedValue(new Error("network"));
    const { result } = renderFlow();

    act(() => {
      result.current.answer("good");
    });
    await act(async () => {
      await result.current.submit();
    });

    expect(toast.error).toHaveBeenCalledWith(SYMPTOM_MESSAGES.saveFailed);
    expect(result.current.phase).toBe("questions");
  });
});
