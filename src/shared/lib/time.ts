import type { Period } from "@/features/reminders/data/reminders";
import { toAsciiDigits } from "@/shared/lib/utils";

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

/** Normalizes user input (Persian digits, single-digit hour) to `HH:MM`. */
export function normalizeTime(raw: string): string | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(toAsciiDigits(raw.trim()));
  if (!match) return null;

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  if (hour > 23 || minute > 59) return null;

  return formatTimeValue(hour, minute);
}

export function hasTimePassed(time: string, now: string): boolean {
  const { hour, minute } = parseTimeValue(time);
  const { hour: nowHour, minute: nowMinute } = parseTimeValue(now);
  return hour * 60 + minute < nowHour * 60 + nowMinute;
}

export function periodFromHour(hour: number): Period {
  if (hour >= 5 && hour < 12) return "صبح";
  if (hour >= 12 && hour < 17) return "ظهر";
  if (hour >= 17 && hour < 20) return "عصر";
  return "شب";
}

export function periodFromTime(time: string): Period {
  return periodFromHour(parseTimeValue(time).hour);
}
