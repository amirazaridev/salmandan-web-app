import "server-only";

import {
  isKnownQuestionId,
  type Answers,
} from "@/features/symptoms/domain/questions";
import { answeredPercent } from "@/features/symptoms/domain/progress";
import {
  monthlyPoints,
  SYMPTOM_HISTORY_LIMIT,
  weeklyPoints,
  type DatedSymptomPoint,
} from "@/features/symptoms/domain/summary";
import type {
  SymptomsSummary,
  TodaySymptoms,
} from "@/features/symptoms/domain/types";
import { requireUser } from "@/server/auth/session";
import {
  findSymptomByDate,
  listSymptoms,
} from "@/features/symptoms/server/symptom.repository";
import { dayKeyInTehran } from "@/shared/lib/date";

function toAnswers(raw: Record<string, string>): Answers {
  const answers: Answers = {};

  for (const [id, value] of Object.entries(raw)) {
    if (isKnownQuestionId(id) && typeof value === "string" && value !== "") {
      answers[id] = value;
    }
  }

  return answers;
}

export async function loadTodaySymptoms(): Promise<TodaySymptoms> {
  const user = await requireUser();
  const record = await findSymptomByDate(user.id, dayKeyInTehran());

  return {
    record,
    answers: record ? toAnswers(record.answers) : {},
  };
}

export async function loadSymptomsSummary(): Promise<SymptomsSummary> {
  const user = await requireUser();
  const today = dayKeyInTehran();
  const records = await listSymptoms(user.id, SYMPTOM_HISTORY_LIMIT);

  const points: DatedSymptomPoint[] = records.map((record) => ({
    date: record.date,
    pain: record.pain ?? 0,
    fatigue: record.fatigue ?? 0,
    nausea: record.nausea ?? 0,
  }));

  const todayRecord = records.find((record) => record.date === today) ?? null;

  return {
    weekly: weeklyPoints(points, today),
    monthly: monthlyPoints(points, today),
    today: {
      recorded: todayRecord !== null,
      progress: todayRecord ? answeredPercent(todayRecord.answers) : 0,
      safetyFlag: todayRecord?.safetyFlag ?? false,
    },
  };
}
