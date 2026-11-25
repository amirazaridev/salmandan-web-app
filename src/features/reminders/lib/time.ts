import type { Period } from "@/features/reminders/data/reminders";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Formats hour/minute as a `HH:MM` string used by the reminders data model. */
export function formatTimeValue(hour: number, minute: number): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** Splits a `HH:MM` string into numeric hour and minute values. */
export function parseTimeValue(time: string): { hour: number; minute: number } {
  const [rawHour = "0", rawMinute = "0"] = time.split(":");
  const hour = Number(rawHour);
  const minute = Number(rawMinute);

  return {
    hour: Number.isFinite(hour) ? Math.min(23, Math.max(0, hour)) : 0,
    minute: Number.isFinite(minute) ? Math.min(59, Math.max(0, minute)) : 0,
  };
}

/** Whether an `HH:MM` clock value is strictly earlier than another one. */
export function hasTimePassed(time: string, now: string): boolean {
  const { hour, minute } = parseTimeValue(time);
  const { hour: nowHour, minute: nowMinute } = parseTimeValue(now);
  return hour * 60 + minute < nowHour * 60 + nowMinute;
}

/** Derives the Persian day period from a 24-hour clock value. */
export function periodFromHour(hour: number): Period {
  if (hour >= 5 && hour < 12) return "صبح";
  if (hour >= 12 && hour < 17) return "ظهر";
  if (hour >= 17 && hour < 20) return "عصر";
  return "شب";
}

/** Converts Latin digits to Persian digits for display. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

/** Formats a `HH:MM` time for display, e.g. «۰۸:۳۰». */
export function formatTimeFa(time: string): string {
  return toPersianDigits(time);
}
