import type { Reminder } from "@/features/reminders/domain/reminders";

export type ReminderDay = {
  date: string;
  items: Reminder[];
  doneCount: number;
  total: number;
};

export type TodayMedications = {
  date: string;
  items: Reminder[];
  doneCount: number;
  total: number;
};
