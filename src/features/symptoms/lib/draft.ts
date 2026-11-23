import type { Answers } from "@/features/symptoms/data/questions";

const DRAFT_KEY = "salmandan_symptom_draft_v1";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export type SymptomDraft = {
  date: string;
  answers: Answers;
  currentId: string;
  phase: "questions" | "summary";
  questionIds: string[];
  savedAt: number;
};

export function localDayKey(): string {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export function loadDraft(): SymptomDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;

    const value = JSON.parse(raw) as Partial<SymptomDraft>;
    if (
      value.date !== localDayKey() ||
      typeof value.savedAt !== "number" ||
      Date.now() - value.savedAt > MAX_AGE_MS ||
      !value.answers ||
      typeof value.answers !== "object" ||
      typeof value.currentId !== "string" ||
      (value.phase !== "questions" && value.phase !== "summary") ||
      !Array.isArray(value.questionIds)
    ) {
      window.localStorage.removeItem(DRAFT_KEY);
      return null;
    }

    return value as SymptomDraft;
  } catch {
    return null;
  }
}

export function saveDraft(draft: SymptomDraft): void {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    void 0;
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    void 0;
  }
}
