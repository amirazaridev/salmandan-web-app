export const REMINDER_RANGES = ["day", "week", "month"] as const;

export type ReminderRange = (typeof REMINDER_RANGES)[number];

export const REMINDER_RANGE_DAYS: Record<ReminderRange, number> = {
  day: 1,
  week: 7,
  month: 30,
};

export const MAX_REMINDER_RANGE_DAYS = Math.max(
  ...Object.values(REMINDER_RANGE_DAYS),
);
