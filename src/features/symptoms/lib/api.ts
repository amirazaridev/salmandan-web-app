import {
  baseQuestions,
  followUpIdsByBase,
  type Answers,
} from "@/features/symptoms/data/questions";
import type { SymptomRecordDTO } from "@/features/symptoms/actions/save-symptoms";
import { apiFetch } from "@/shared/lib/api-server";

/**
 * Every question id the form can currently render. Stored answers from older
 * versions of the catalog are dropped so resubmitting them cannot trigger the
 * backend's "unknown question id" validation error.
 */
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

/**
 * The backend keys records by `Carbon::today()` in the app timezone, which is
 * Asia/Tehran. Computing the same day here keeps the prefill correct even when
 * the server process runs in another timezone.
 */
function todayInTehran(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export type TodaySymptoms = {
  record: SymptomRecordDTO | null;
  answers: Answers;
};

/**
 * Loads the record the user already saved for today, if any. The endpoint is
 * sorted by date descending, but the date is matched explicitly instead of
 * relying on that order.
 */
export async function getTodaySymptoms(): Promise<TodaySymptoms> {
  const { data } = await apiFetch<SymptomRecordDTO[]>("/symptoms");
  const record = data.find((item) => item.date === todayInTehran()) ?? null;

  return {
    record,
    answers: record ? toAnswers(record.answers) : {},
  };
}
