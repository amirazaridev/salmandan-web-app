const TEHRAN_TIME_ZONE = "Asia/Tehran";

// Cached formatters: constructing Intl.DateTimeFormat is expensive, and these
// run once per generated day key on the server.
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

/** Returns the current Tehran clock time as a zero-padded `HH:MM` string. */
export function timeKeyInTehran(date: Date = new Date()): string {
  return clockFormatter.format(date);
}

/** Converts a `YYYY-MM-DD` day key to a Date anchored at UTC noon so day
    arithmetic never crosses a timezone boundary. */
function dayKeyToDate(dayKey: string): Date {
  const [year = 0, month = 1, day = 1] = dayKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

/** Shifts a `YYYY-MM-DD` day key by a whole number of days. */
export function shiftDayKey(dayKey: string, days: number): string {
  const date = dayKeyToDate(dayKey);
  date.setUTCDate(date.getUTCDate() + days);
  return dayKeyFormatter.format(date);
}

/** Inclusive list of day keys from `dayKey - pastDays` to `dayKey + futureDays`. */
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

export type JalaliDateParts = {
  weekday: string;
  day: string;
  month: string;
  year: string;
};

/** Jalali (Persian calendar) parts of a day key, with Persian digits. */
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

/** Formats a day key as «سه‌شنبه ۲۳ خرداد ۱۴۰۳». */
export function formatJalaliLong(dayKey: string): string {
  const { weekday, day, month, year } = getJalaliDateParts(dayKey);
  return `${weekday} ${day} ${month} ${year}`;
}
