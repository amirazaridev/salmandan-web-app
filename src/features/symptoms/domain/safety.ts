import type {
  Answers,
  AnswerValue,
  BaseQuestionId,
} from "@/features/symptoms/domain/questions";

const SAFETY_YES_IDS: readonly BaseQuestionId[] = [
  "bleeding",
  "fall",
  "selfHarm",
];

const SAFETY_VOMITING_VALUES: readonly string[] = ["2", "3+"];
const SAFETY_BREATHLESSNESS_VALUES: readonly string[] = ["high", "veryHigh"];

export function isSafetyAnswer(id: string, value: AnswerValue): boolean {
  if (SAFETY_YES_IDS.includes(id as BaseQuestionId)) {
    return value === "yes";
  }

  if (id === "vomitingCount") {
    return typeof value === "string" && SAFETY_VOMITING_VALUES.includes(value);
  }

  if (id === "breathlessnessSeverity") {
    return (
      typeof value === "string" && SAFETY_BREATHLESSNESS_VALUES.includes(value)
    );
  }

  return false;
}

export function hasSafetyFlag(answers: Answers): boolean {
  return Object.entries(answers).some(([id, value]) =>
    isSafetyAnswer(id, value),
  );
}
