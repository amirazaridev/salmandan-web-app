/**
 * Pure symptom catalog shared by the form UI and the server-side validation.
 * Keep this file free of React/icons so it can be imported from server actions.
 */

export type AnswerValue = string | null;
export type Answers = Record<string, AnswerValue>;

export const SEVERITY_SCORES = {
  none: 0,
  low: 2.5,
  medium: 5,
  high: 7.5,
  veryHigh: 10,
} as const;

export type Severity = keyof typeof SEVERITY_SCORES;

/** Display order used by the symptom form (worst to best). */
export const SEVERITY_VALUES = [
  "veryHigh",
  "high",
  "medium",
  "low",
  "none",
] as const;

export const MOOD_VALUES = [
  "veryBad",
  "bad",
  "okay",
  "good",
  "veryGood",
] as const;

export const YES_NO_VALUES = ["yes", "no"] as const;

export const SLEEP_VALUES = ["under4", "4to6", "6to8", "over8"] as const;

export const EMOTIONAL_VALUES = [
  "calm",
  "worried",
  "sad",
  "lonely",
  "good",
] as const;

export const APPETITE_VALUES = ["low", "medium", "good"] as const;

export const FLUID_VALUES = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
] as const;

export const BOWEL_VALUES = [
  "normal",
  "constipation",
  "diarrhea",
  "urinary",
] as const;

export const VOMITING_COUNT_VALUES = ["1", "2", "3+"] as const;

export const BASE_QUESTION_IDS = [
  "mood",
  "pain",
  "fatigue",
  "sleep",
  "emotional",
  "nausea",
  "vomiting",
  "appetite",
  "fluids",
  "bowel",
  "fever",
  "breathlessness",
  "bleeding",
  "fall",
  "selfHarm",
  "newSymptom",
] as const;

export const FOLLOW_UP_IDS = [
  "nauseaSeverity",
  "vomitingCount",
  "breathlessnessSeverity",
  "newSymptomDetail",
] as const;

export const FOLLOW_UP_BY_BASE: Record<string, string> = {
  nausea: "nauseaSeverity",
  vomiting: "vomitingCount",
  breathlessness: "breathlessnessSeverity",
  newSymptom: "newSymptomDetail",
};

/** Allowed values per question; `null` means free text. */
export const QUESTION_VALUES: Record<string, readonly string[] | null> = {
  mood: MOOD_VALUES,
  pain: SEVERITY_VALUES,
  fatigue: SEVERITY_VALUES,
  sleep: SLEEP_VALUES,
  emotional: EMOTIONAL_VALUES,
  nausea: YES_NO_VALUES,
  vomiting: YES_NO_VALUES,
  appetite: APPETITE_VALUES,
  fluids: FLUID_VALUES,
  bowel: BOWEL_VALUES,
  fever: YES_NO_VALUES,
  breathlessness: YES_NO_VALUES,
  bleeding: YES_NO_VALUES,
  fall: YES_NO_VALUES,
  selfHarm: YES_NO_VALUES,
  newSymptom: YES_NO_VALUES,
  nauseaSeverity: SEVERITY_VALUES,
  vomitingCount: VOMITING_COUNT_VALUES,
  breathlessnessSeverity: SEVERITY_VALUES,
  newSymptomDetail: null,
};

export const SAFETY_YES_IDS = ["bleeding", "fall", "selfHarm"] as const;
export const SAFETY_VOMITING_VALUES = ["2", "3+"] as const;
export const SAFETY_BREATHLESSNESS_VALUES = ["high", "veryHigh"] as const;

export function isKnownQuestionId(id: string): boolean {
  return id in QUESTION_VALUES;
}

/** Whether a non-empty answer is valid for the given question id. */
export function isAllowedAnswer(id: string, value: string): boolean {
  const values = QUESTION_VALUES[id];

  if (values === undefined) return false;
  if (values === null) return value.trim().length > 0;

  return values.includes(value);
}

/** Question ids required to consider a day's check-in complete. */
export function expectedQuestionIds(answers: Answers): string[] {
  const expected: string[] = [...BASE_QUESTION_IDS];

  for (const base of ["nausea", "vomiting", "breathlessness"]) {
    if (answers[base] === "yes") {
      expected.push(FOLLOW_UP_BY_BASE[base]);
    }
  }

  return expected;
}
