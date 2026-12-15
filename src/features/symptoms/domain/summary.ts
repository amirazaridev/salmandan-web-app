import {
  dayKeyInTehran,
  getJalaliDateParts,
  shiftDayKey,
} from "@/shared/lib/date";

export const TREND_DAYS = 28;

export const SYMPTOM_HISTORY_LIMIT = TREND_DAYS + 2;

export type SymptomPoint = {
  label: string;
  pain: number;
  fatigue: number;
  nausea: number;
  hasRecord: boolean;
};

export type DatedSymptomPoint = {
  date: string;
  pain: number;
  fatigue: number;
  nausea: number;
};

const MONTH_WEEK_LABELS = ["هفته اول", "هفته دوم", "هفته سوم", "هفته چهارم"];

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function emptyPoint(label: string): SymptomPoint {
  return { label, pain: 0, fatigue: 0, nausea: 0, hasRecord: false };
}

export function weeklyPoints(
  records: DatedSymptomPoint[],
  today: string = dayKeyInTehran(),
): SymptomPoint[] {
  const byDate = new Map(records.map((record) => [record.date, record]));

  return Array.from({ length: 7 }, (_, index) => {
    const dayKey = shiftDayKey(today, index - 6);
    const record = byDate.get(dayKey);
    const label = getJalaliDateParts(dayKey).weekday;

    if (!record) {
      return emptyPoint(label);
    }

    return {
      label,
      pain: round1(record.pain),
      fatigue: round1(record.fatigue),
      nausea: round1(record.nausea),
      hasRecord: true,
    };
  });
}

export function monthlyPoints(
  records: DatedSymptomPoint[],
  today: string = dayKeyInTehran(),
): SymptomPoint[] {
  return MONTH_WEEK_LABELS.map((label, index) => {
    const start = shiftDayKey(today, -(27 - 7 * index));
    const end = shiftDayKey(today, -(21 - 7 * index));

    const bucket = records.filter(
      (record) => record.date >= start && record.date <= end,
    );

    if (bucket.length === 0) return emptyPoint(label);

    const average = (key: "pain" | "fatigue" | "nausea") =>
      round1(
        bucket.reduce((total, record) => total + record[key], 0) /
          bucket.length,
      );

    return {
      label,
      pain: average("pain"),
      fatigue: average("fatigue"),
      nausea: average("nausea"),
      hasRecord: true,
    };
  });
}
