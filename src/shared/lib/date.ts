const TEHRAN_TIME_ZONE = "Asia/Tehran";

const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TEHRAN_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const jalaliFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: TEHRAN_TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const clockFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TEHRAN_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function dayKeyInTehran(date: Date = new Date()): string {
  return dayKeyFormatter.format(date);
}
export function timeKeyInTehran(date: Date = new Date()): string {
  return clockFormatter.format(date);
}

export function dayKeyToUtcDate(dayKey: string): Date {
  return new Date(`${dayKey}T00:00:00.000Z`);
}

export function utcDateToDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function dayKeyToDate(dayKey: string): Date {
  const [year = 0, month = 1, day = 1] = dayKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

export function shiftDayKey(dayKey: string, days: number): string {
  const date = dayKeyToDate(dayKey);
  date.setUTCDate(date.getUTCDate() + days);
  return dayKeyFormatter.format(date);
}

export function buildDayRange(
  dayKey: string,
  pastDays: number,
  futureDays: number,
): string[] {
  const days: string[] = [];
  for (let offset = -pastDays; offset <= futureDays; offset += 1) {
    days.push(shiftDayKey(dayKey, offset));
  }
  return days;
}

export function buildDaySpan(startDayKey: string, days: number): string[] {
  const span: string[] = [];

  for (let offset = 0; offset < days; offset += 1) {
    span.push(shiftDayKey(startDayKey, offset));
  }

  return span;
}

export type JalaliDateParts = {
  weekday: string;
  day: string;
  month: string;
  year: string;
};

export function getJalaliDateParts(dayKey: string): JalaliDateParts {
  const parts = jalaliFormatter.formatToParts(dayKeyToDate(dayKey));

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";

  return {
    weekday: part("weekday"),
    day: part("day"),
    month: part("month"),
    year: part("year"),
  };
}

export function formatJalaliLong(dayKey: string): string {
  const { weekday, day, month, year } = getJalaliDateParts(dayKey);
  return `${weekday} ${day} ${month} ${year}`;
}
