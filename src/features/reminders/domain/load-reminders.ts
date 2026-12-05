import "server-only";

import type {
  ReminderDay,
  TodayMedications,
} from "@/features/reminders/domain/types";
import { requireUser } from "@/server/auth/session";
import {
  listReminderCategories,
  listRemindersForDate,
} from "@/features/reminders/server/reminder.repository";
import type { CategorySummary } from "@/shared/types/category";
import { dayKeyInTehran, timeKeyInTehran } from "@/shared/lib/date";
import { hasTimePassed } from "@/shared/lib/time";

export async function loadReminderCategories(): Promise<CategorySummary[]> {
  return listReminderCategories();
}

export async function loadReminderDay(
  userId: number,
  date: string,
): Promise<ReminderDay> {
  const items = await listRemindersForDate(userId, date);

  return {
    date,
    items,
    doneCount: items.filter((item) => item.done).length,
    total: items.length,
  };
}

export async function loadTodayMedications(): Promise<TodayMedications> {
  const user = await requireUser();
  const day = await loadReminderDay(user.id, dayKeyInTehran());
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
