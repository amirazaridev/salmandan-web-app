import type { PrismaClient } from "../../src/generated/prisma/client";
import {
  APPETITE_VALUES,
  EMOTIONAL_VALUES,
  FLUID_VALUES,
  MOOD_VALUES,
  SEVERITY_VALUES,
  SLEEP_VALUES,
} from "../../src/features/symptoms/domain/questions";
import { hasSafetyFlag } from "../../src/features/symptoms/domain/safety";
import { symptomScores } from "../../src/features/symptoms/domain/scoring";
import { dayKeyToUtcDate, shiftDayKey } from "../../src/shared/lib/date";

import { createSeededRandom, pick, type Random } from "./random";

export const SYMPTOM_HISTORY_DAYS = 30;

const SAFETY_DAY_OFFSET = 5;
const RANDOM_SEED = 20261215;

const NEW_SYMPTOM_DETAILS = [
  "احساس ضعف و بی‌حالی",
  "بی‌قراری هنگام خواب",
  "کاهش اشتها از دیروز",
];

export type SeedSymptomRecord = {
  date: string;
  answers: Record<string, string>;
  pain: number;
  fatigue: number;
  nausea: number;
  safetyFlag: boolean;
};

function severityValue(
  progress: number,
  from: number,
  to: number,
  random: Random,
): string {
  const jitter = (random() - 0.5) * 1.4;
  const index = Math.round(from + (to - from) * progress + jitter);
  const clamped = Math.min(SEVERITY_VALUES.length - 1, Math.max(0, index));

  return SEVERITY_VALUES[clamped];
}

function buildDayAnswers(
  progress: number,
  random: Random,
  isSafetyDay: boolean,
): Record<string, string> {
  const answers: Record<string, string> = {
    mood: pick(random, MOOD_VALUES),
    pain: severityValue(progress, 1.8, 3.6, random),
    fatigue: severityValue(progress, 1.4, 3.4, random),
    sleep: pick(random, SLEEP_VALUES),
    emotional: pick(random, EMOTIONAL_VALUES),
    nausea: "no",
    vomiting: "no",
    appetite: pick(random, APPETITE_VALUES.slice(1)),
    fluids: pick(random, FLUID_VALUES.slice(4)),
    bowel: random() < 0.2 ? "constipation" : "normal",
    fever: random() < 0.1 ? "yes" : "no",
    breathlessness: "no",
    bleeding: isSafetyDay ? "yes" : "no",
    fall: "no",
    selfHarm: "no",
    newSymptom: "no",
  };

  if (random() < 0.3) {
    answers.nausea = "yes";
    answers.nauseaSeverity = severityValue(progress, 1.5, 3.2, random);
  }

  if (random() < 0.08) {
    answers.vomiting = "yes";
    answers.vomitingCount = "1";
  }

  if (random() < 0.15) {
    answers.breathlessness = "yes";
    answers.breathlessnessSeverity = severityValue(progress, 2.4, 3.8, random);
  }

  if (random() < 0.12) {
    answers.newSymptom = "yes";
    answers.newSymptomDetail = pick(random, NEW_SYMPTOM_DETAILS);
  }

  return answers;
}

export function buildSymptomHistory(today: string): SeedSymptomRecord[] {
  const random = createSeededRandom(RANDOM_SEED);
  const records: SeedSymptomRecord[] = [];

  for (let index = 0; index < SYMPTOM_HISTORY_DAYS; index += 1) {
    const offsetFromToday = SYMPTOM_HISTORY_DAYS - 1 - index;
    const progress = index / (SYMPTOM_HISTORY_DAYS - 1);
    const answers = buildDayAnswers(
      progress,
      random,
      offsetFromToday === SAFETY_DAY_OFFSET,
    );
    const scores = symptomScores(answers);

    records.push({
      date: shiftDayKey(today, -offsetFromToday),
      answers,
      pain: scores.pain,
      fatigue: scores.fatigue,
      nausea: scores.nausea,
      safetyFlag: hasSafetyFlag(answers),
    });
  }

  return records;
}

export async function replaceSymptomHistory(
  prisma: PrismaClient,
  userId: number,
  records: SeedSymptomRecord[],
): Promise<void> {
  await prisma.$transaction([
    prisma.symptomRecord.deleteMany({ where: { userId } }),
    prisma.symptomRecord.createMany({
      data: records.map((record) => ({
        userId,
        date: dayKeyToUtcDate(record.date),
        answers: record.answers,
        pain: record.pain,
        fatigue: record.fatigue,
        nausea: record.nausea,
        safetyFlag: record.safetyFlag,
      })),
    }),
  ]);
}
