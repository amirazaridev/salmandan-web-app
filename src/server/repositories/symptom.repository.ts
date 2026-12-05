import "server-only";

import { prisma } from "@/server/db";

export type SymptomRecordEntity = {
  id: number;
  date: string;
  answers: Record<string, string>;
  pain: number | null;
  fatigue: number | null;
  nausea: number | null;
  safetyFlag: boolean;
};

export type SymptomScoresInput = {
  pain: number;
  fatigue: number;
  nausea: number;
};

function toDate(dayKey: string): Date {
  return new Date(`${dayKey}T00:00:00.000Z`);
}

function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function mapRecord(record: {
  id: number;
  date: Date;
  answers: unknown;
  pain: { toNumber(): number } | null;
  fatigue: { toNumber(): number } | null;
  nausea: { toNumber(): number } | null;
  safetyFlag: boolean;
}): SymptomRecordEntity {
  return {
    id: record.id,
    date: toDayKey(record.date),
    answers: (record.answers ?? {}) as Record<string, string>,
    pain: record.pain?.toNumber() ?? null,
    fatigue: record.fatigue?.toNumber() ?? null,
    nausea: record.nausea?.toNumber() ?? null,
    safetyFlag: record.safetyFlag,
  };
}

export async function listSymptoms(
  userId: number,
  limit = 30,
): Promise<SymptomRecordEntity[]> {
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
): Promise<SymptomRecordEntity | null> {
  const record = await prisma.symptomRecord.findUnique({
    where: { userId_date: { userId, date: toDate(dayKey) } },
  });

  return record ? mapRecord(record) : null;
}

export async function upsertSymptom(
  userId: number,
  dayKey: string,
  answers: Record<string, string>,
  scores: SymptomScoresInput,
  safetyFlag: boolean,
): Promise<SymptomRecordEntity> {
  const date = toDate(dayKey);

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
