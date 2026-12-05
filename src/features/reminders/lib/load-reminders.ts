import "server-only";

import type { Reminder } from "@/features/reminders/data/reminders";
import { hasTimePassed, periodFromTime } from "@/shared/lib/time";
import type {
  ReminderDay,
  TodayMedications,
} from "@/features/reminders/lib/types";
import { requireUser } from "@/server/auth/session";
import {
  listReminderCategories,
  listRemindersForDate,
  type ReminderEntity,
} from "@/server/repositories/reminder.repository";
import type { CategorySummary } from "@/shared/types/category";
import { dayKeyInTehran, timeKeyInTehran } from "@/shared/lib/date";

export function toReminder(entity: ReminderEntity): Reminder {
  return {
    id: entity.id,
    category: entity.category,
    title: entity.title,
    description: entity.description,
    time: entity.time,
    period: periodFromTime(entity.time),
    done: entity.done,
  };
}

export async function loadReminderCategories(): Promise<CategorySummary[]> {
  return listReminderCategories();
}

export async function loadReminderDay(date: string): Promise<ReminderDay> {
  const user = await requireUser();
  const items = (await listRemindersForDate(user.id, date)).map(toReminder);

  return {
    date,
    items,
    doneCount: items.filter((item) => item.done).length,
    total: items.length,
  };
}

export async function loadTodayMedications(): Promise<TodayMedications> {
  const day = await loadReminderDay(dayKeyInTehran());
  const now = timeKeyInTehran();

  const items = day.items.filter(
    (item) => item.category === "pill" && !hasTimePassed(item.time, now),
  );

  return {
    date: day.date,
    items,
    doneCount: items.filter((item) => item.done).length,
    total: items.length,
  };
}
