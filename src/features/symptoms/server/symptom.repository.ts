import "server-only";

import { prisma } from "@/server/db/prisma";
import { SYMPTOM_HISTORY_LIMIT } from "@/features/symptoms/domain/summary";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { dayKeyToUtcDate, utcDateToDayKey } from "@/shared/lib/date";

export type SymptomScoresInput = {
  pain: number;
  fatigue: number;
  nausea: number;
};

type SymptomRecordRow = {
  id: number;
  date: Date;
  answers: unknown;
  pain: { toNumber(): number } | null;
  fatigue: { toNumber(): number } | null;
  nausea: { toNumber(): number } | null;
  safetyFlag: boolean;
};

function toAnswerRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};

  const answers: Record<string, string> = {};

  for (const [id, value] of Object.entries(raw)) {
    if (typeof value === "string") answers[id] = value;
  }

  return answers;
}

function mapRecord(record: SymptomRecordRow): SymptomRecordDTO {
  return {
    id: record.id,
    date: utcDateToDayKey(record.date),
    answers: toAnswerRecord(record.answers),
    pain: record.pain?.toNumber() ?? null,
    fatigue: record.fatigue?.toNumber() ?? null,
    nausea: record.nausea?.toNumber() ?? null,
    safetyFlag: record.safetyFlag,
  };
}

export async function listSymptoms(
  userId: number,
  limit = SYMPTOM_HISTORY_LIMIT,
): Promise<SymptomRecordDTO[]> {
  const records = await prisma.symptomRecord.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    take: limit,
  });

  return records.map(mapRecord);
}

export async function findSymptomByDate(
  userId: number,
  dayKey: string,
): Promise<SymptomRecordDTO | null> {
  const record = await prisma.symptomRecord.findUnique({
    where: { userId_date: { userId, date: dayKeyToUtcDate(dayKey) } },
  });

  return record ? mapRecord(record) : null;
}

export async function upsertSymptom(
  userId: number,
  dayKey: string,
  answers: Record<string, string>,
  scores: SymptomScoresInput,
  safetyFlag: boolean,
): Promise<SymptomRecordDTO> {
  const date = dayKeyToUtcDate(dayKey);

  const record = await prisma.symptomRecord.upsert({
    where: { userId_date: { userId, date } },
    create: {
      userId,
      date,
      answers,
      pain: scores.pain,
      fatigue: scores.fatigue,
      nausea: scores.nausea,
      safetyFlag,
    },
    update: {
      answers,
      pain: scores.pain,
      fatigue: scores.fatigue,
      nausea: scores.nausea,
      safetyFlag,
    },
  });

  return mapRecord(record);
}
