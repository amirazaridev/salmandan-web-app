import {
  isAllowedAnswer,
  isKnownQuestionId,
  pruneFollowUpAnswers,
  type Answers,
} from "@/features/symptoms/domain/questions";
import { dayKeyInTehran } from "@/shared/lib/date";

const DRAFT_KEY = "salmandan_symptom_draft_v1";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export type SymptomDraft = {
  date: string;
  answers: Answers;
  currentId: string;
  phase: "questions" | "summary";
  savedAt: number;
};

function sanitizeAnswers(raw: unknown): Answers | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;

  const answers: Answers = {};

  for (const [id, value] of Object.entries(raw)) {
    if (!isKnownQuestionId(id)) continue;
    if (typeof value !== "string") continue;
    if (value.trim() === "") continue;
    if (!isAllowedAnswer(id, value)) continue;

    answers[id] = value;
  }

  return pruneFollowUpAnswers(answers);
}

export function loadDraft(): SymptomDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;

    const value = JSON.parse(raw) as Partial<SymptomDraft>;
    const answers = sanitizeAnswers(value.answers);

    if (
      value.date !== dayKeyInTehran() ||
      typeof value.savedAt !== "number" ||
      Date.now() - value.savedAt > MAX_AGE_MS ||
      answers === null ||
      typeof value.currentId !== "string" ||
      (value.phase !== "questions" && value.phase !== "summary")
    ) {
      clearDraft();
      return null;
    }

    return {
      date: value.date,
      answers,
      currentId: value.currentId,
      phase: value.phase,
      savedAt: value.savedAt,
    };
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
