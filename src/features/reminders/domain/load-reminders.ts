import "server-only";

import type { Reminder } from "@/shared/types/reminder";
import type {
  ReminderDay,
  TodayMedications,
} from "@/features/reminders/domain/types";
import { requireUser } from "@/server/auth/session";
import {
  listReminderCategories,
  listRemindersForDate,
} from "@/features/reminders/server/reminder.repository";
import { REMINDER_CATEGORY_IDS } from "@/features/reminders/domain/reminders";
import { countDone } from "@/features/reminders/domain/reminder-selectors";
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

  return { date, items };
}

function isUpcomingPill(item: Reminder, now: string): boolean {
  return (
    item.category === REMINDER_CATEGORY_IDS.pill &&
    !hasTimePassed(item.time, now)
  );
}

export async function loadTodayMedications(): Promise<TodayMedications> {
  const user = await requireUser();
  const day = await loadReminderDay(user.id, dayKeyInTehran());
  const now = timeKeyInTehran();

  const items = day.items.filter((item) => isUpcomingPill(item, now));

  return {
    date: day.date,
    items,
    doneCount: countDone(items),
    total: items.length,
  };
}
