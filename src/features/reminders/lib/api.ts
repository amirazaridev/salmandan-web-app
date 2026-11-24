import type {
  CategoryId,
  Period,
  Reminder,
} from "@/features/reminders/data/reminders";
import { apiFetch } from "@/shared/lib/api-server";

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

type ApiMedicationItem = {
  id: string;
  category: string;
  title: string;
  description: string | null;
  time: string;
  period: string;
  done: boolean;
};

type ApiTodayMedications = {
  date: string;
  items: ApiMedicationItem[];
  doneCount: number;
  total: number;
};

export type TodayMedications = {
  date: string;
  items: Reminder[];
  doneCount: number;
  total: number;
};

const CATEGORY_IDS = new Set<CategoryId>(["pill", "activity", "nutrition"]);
const PERIODS = new Set<Period>(["صبح", "ظهر", "عصر", "شب"]);

/** Categories come from the API seeder; the client only maps icons onto them. */
export async function getReminderCategories(): Promise<ApiReminderCategory[]> {
  const { data } = await apiFetch<ApiReminderCategory[]>(
    "/reminder-categories",
  );
  return Array.isArray(data) ? data : [];
}

/** Dated, user-owned planner items for the «برنامه من» screen. */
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
  const { data } = await apiFetch<ApiTodayMedications>("/medications/today");

  const items: Reminder[] = data.items.map((item) => ({
    id: item.id,
    takeId: item.id,
    category: CATEGORY_IDS.has(item.category as CategoryId)
      ? (item.category as CategoryId)
      : "pill",
    title: item.title,
    description: item.description ?? "",
    time: item.time,
    period: PERIODS.has(item.period as Period) ? (item.period as Period) : "صبح",
    done: item.done,
  }));

  return {
    date: data.date,
    items,
    doneCount: items.filter((item) => item.done).length,
    total: items.length,
  };
}
