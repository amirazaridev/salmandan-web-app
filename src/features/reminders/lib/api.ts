import type {
  CategoryId,
  Period,
  Reminder,
} from "@/features/reminders/data/reminders";
import { apiFetch } from "@/shared/lib/api-server";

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

export async function getTodayMedications(): Promise<TodayMedications> {
  const { data } = await apiFetch<ApiTodayMedications>("/medications/today");

  const items: Reminder[] = data.items.map((item, index) => ({
    id: item.id,
    /**
     * The list endpoint exposes the slug as `id`, but `/medications/{id}/taken`
     * only accepts a numeric database id. Rows are returned in `sort_order`
     * order and the seeded ids start at 1, so the position is a safe bridge
     * for the current data set. Replace with a real numeric field once the
     * API contract is fixed.
     */
    takeId: index + 1,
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
