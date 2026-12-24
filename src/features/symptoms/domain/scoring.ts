import type { Answers, QuestionId } from "@/features/symptoms/domain/questions";

export type SymptomScores = {
  pain: number;
  fatigue: number;
  nausea: number;
};

const SEVERITY_SCORES = {
  none: 0,
  low: 2.5,
  medium: 5,
  high: 7.5,
  veryHigh: 10,
} as const;

type Severity = keyof typeof SEVERITY_SCORES;

function severityOf(answers: Answers, id: QuestionId): number {
  const value = answers[id];

  if (typeof value !== "string" || !Object.hasOwn(SEVERITY_SCORES, value)) {
    return 0;
  }

  return SEVERITY_SCORES[value as Severity];
}

export function symptomScores(answers: Answers): SymptomScores {
  return {
    pain: severityOf(answers, "pain"),
    fatigue: severityOf(answers, "fatigue"),
    nausea:
      answers["nausea"] === "yes" ? severityOf(answers, "nauseaSeverity") : 0,
  };
}
