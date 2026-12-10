import type { CategoryId, Reminder } from "@/shared/types/reminder";
import type { ReminderRange } from "@/features/reminders/domain/reminder-range";

export type ReminderDay = {
  date: string;
  items: Reminder[];
};

export type TodayMedications = ReminderDay & {
  doneCount: number;
  total: number;
};

export type ReminderFormPayload = {
  title: string;
  description: string;
  category: CategoryId;
  hour: number;
  minute: number;
  range: ReminderRange;
};

export type ReminderSeriesItem = {
  date: string;
  reminder: Reminder;
};
