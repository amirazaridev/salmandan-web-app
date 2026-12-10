import type { Category } from "@/features/reminders/domain/reminders";
import type { CategoryId, Reminder } from "@/shared/types/reminder";

export type CategoryFilter = CategoryId | "all";

export function buildCategoryIndex(
  categories: Category[],
): Map<CategoryId, Category> {
  return new Map(categories.map((category) => [category.id, category]));
}

export function countRemindersByCategory(
  items: Reminder[],
): Record<CategoryId, number> {
  const counts: Record<CategoryId, number> = {};

  for (const item of items) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }

  return counts;
}

export function filterRemindersByCategory(
  items: Reminder[],
  filter: CategoryFilter,
): Reminder[] {
  if (filter === "all") return items;

  return items.filter((item) => item.category === filter);
}

export function countDone(items: Reminder[]): number {
  return items.reduce((total, item) => (item.done ? total + 1 : total), 0);
}
