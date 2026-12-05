import "server-only";

import {
  isKnownQuestionId,
  type Answers,
} from "@/features/symptoms/domain/catalog";
import { dailyProgress } from "@/features/symptoms/domain/scoring";
import {
  monthlyPoints,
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

/** Day keys with a check-in, newest first; used by the dashboard trend. */
export async function loadRecentSymptomDates(): Promise<string[]> {
  const user = await requireUser();
  const records = await listSymptoms(user.id, 30);

  return records.map((record) => record.date);
}

export async function loadSymptomsSummary(): Promise<SymptomsSummary> {
  const user = await requireUser();
  const today = dayKeyInTehran();
  const records = await listSymptoms(user.id, 30);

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
      progress: todayRecord ? dailyProgress(todayRecord.answers) : 0,
      safetyFlag: todayRecord?.safetyFlag ?? false,
    },
  };
}
