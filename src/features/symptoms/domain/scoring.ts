import {
  SAFETY_BREATHLESSNESS_VALUES,
  SAFETY_VOMITING_VALUES,
  SAFETY_YES_IDS,
  SEVERITY_SCORES,
  expectedQuestionIds,
  type AnswerValue,
  type Answers,
  type Severity,
} from "@/features/symptoms/domain/catalog";

export type SymptomScores = {
  pain: number;
  fatigue: number;
  nausea: number;
};

function severityOf(answers: Answers, id: string): number {
  const value = answers[id];

  if (typeof value !== "string" || !(value in SEVERITY_SCORES)) return 0;

  return SEVERITY_SCORES[value as Severity];
}

/** Pain/fatigue/nausea values used by the trend charts (0–10 scale). */
export function symptomScores(answers: Answers): SymptomScores {
  return {
    pain: severityOf(answers, "pain"),
    fatigue: severityOf(answers, "fatigue"),
    nausea:
      answers["nausea"] === "yes" ? severityOf(answers, "nauseaSeverity") : 0,
  };
}

export function isSafetyAnswer(id: string, value: AnswerValue): boolean {
  if ((SAFETY_YES_IDS as readonly string[]).includes(id)) {
    return value === "yes";
  }

  if (id === "vomitingCount") {
    return (
      typeof value === "string" &&
      (SAFETY_VOMITING_VALUES as readonly string[]).includes(value)
    );
  }

  if (id === "breathlessnessSeverity") {
    return (
      typeof value === "string" &&
      (SAFETY_BREATHLESSNESS_VALUES as readonly string[]).includes(value)
    );
  }

  return false;
}

export function hasSafetyFlag(answers: Answers): boolean {
  return Object.entries(answers).some(([id, value]) =>
    isSafetyAnswer(id, value),
  );
}

/** Percentage of the questions that were expected and answered today. */
export function dailyProgress(answers: Answers): number {
  const expected = expectedQuestionIds(answers);

  const answered = expected.filter((id) => {
    const value = answers[id];
    return typeof value === "string" && value.trim() !== "";
  }).length;

  return Math.round((answered / expected.length) * 100);
}
