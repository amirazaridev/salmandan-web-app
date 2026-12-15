import {
  expectedQuestionIds,
  type Answers,
} from "@/features/symptoms/domain/questions";

export function answeredPercent(answers: Answers): number {
  const expected = expectedQuestionIds(answers);
  if (expected.length === 0) return 0;

  const answered = expected.filter((id) => {
    const value = answers[id];
    return typeof value === "string" && value.trim() !== "";
  }).length;

  return Math.round((answered / expected.length) * 100);
}
