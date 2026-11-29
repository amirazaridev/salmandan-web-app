import {
  baseQuestions,
  followUpIdsByBase,
  type Answers,
} from "@/features/symptoms/data/questions";
import type { SymptomRecordDTO } from "@/features/symptoms/actions/save-symptoms";
import { apiFetch } from "@/server/http/api-server";
import { dayKeyInTehran } from "@/shared/lib/date";


const knownQuestionIds = new Set<string>([
  ...baseQuestions.map((question) => question.id),
  ...Object.values(followUpIdsByBase),
]);

function toAnswers(raw: Record<string, string> | null | undefined): Answers {
  const answers: Answers = {};

  for (const [id, value] of Object.entries(raw ?? {})) {
    if (knownQuestionIds.has(id) && typeof value === "string" && value !== "") {
      answers[id] = value;
    }
  }

  return answers;
}

export type TodaySymptoms = {
  record: SymptomRecordDTO | null;
  answers: Answers;
};

export async function getTodaySymptoms(): Promise<TodaySymptoms> {
  const { data } = await apiFetch<SymptomRecordDTO[]>("/symptoms");
  const record = data.find((item) => item.date === dayKeyInTehran()) ?? null;

  return {
    record,
    answers: record ? toAnswers(record.answers) : {},
  };
}
