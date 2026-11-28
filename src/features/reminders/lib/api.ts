import type { Reminder } from "@/features/reminders/data/reminders";
import { hasTimePassed } from "@/features/reminders/lib/time";
import { dayKeyInTehran, timeKeyInTehran } from "@/shared/lib/date";
import { apiFetch } from "@/server/http/api-server";

export type ApiReminderCategory = {
  id: string;
  label: string;
  tone: string;
};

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

export async function getReminderCategories(): Promise<ApiReminderCategory[]> {
  const { data } = await apiFetch<ApiReminderCategory[]>(
    "/reminder-categories",
  );
  return Array.isArray(data) ? data : [];
}

export async function getReminderDay(date: string): Promise<ReminderDay> {
  const { data } = await apiFetch<{
    date: string;
    items?: Reminder[];
    doneCount?: number;
    total?: number;
  }>(`/reminders?date=${encodeURIComponent(date)}`);

  const items = Array.isArray(data?.items) ? data.items : [];

  return {
    date: data?.date ?? date,
    items,
    doneCount: typeof data?.doneCount === "number" ? data.doneCount : 0,
    total: typeof data?.total === "number" ? data.total : items.length,
  };
}


export async function getTodayMedications(): Promise<TodayMedications> {
  const day = await getReminderDay(dayKeyInTehran());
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
