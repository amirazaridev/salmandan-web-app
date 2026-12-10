import { getCategoryIcon, type IconComponent } from "@/shared/constants/icons";
import {
  normalizeCategoryTone,
  type CategoryTone,
} from "@/shared/constants/category-tones";
import type { CategorySummary } from "@/shared/types/category";
import type { CategoryId } from "@/shared/types/reminder";

export type { CategoryId, Period, Reminder } from "@/shared/types/reminder";

export type Category = {
  id: CategoryId;
  label: string;
  icon: IconComponent;
  tone: CategoryTone;
};

export const REMINDER_CATEGORY_IDS = {
  pill: "pill",
} as const;

export const UNKNOWN_CATEGORY: Category = {
  id: "unknown",
  label: "سایر",
  icon: getCategoryIcon(null),
  tone: "blue",
};

export function buildCategories(apiCategories: CategorySummary[]): Category[] {
  return apiCategories.map((category) => ({
    id: category.id,
    label: category.label,
    icon: getCategoryIcon(category.icon),
    tone: normalizeCategoryTone(category.tone),
  }));
}
