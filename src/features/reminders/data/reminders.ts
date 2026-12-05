import { getCategoryIcon, type IconComponent } from "@/shared/constants/icons";
import {
  normalizeCategoryTone,
  type CategoryTone,
} from "@/shared/constants/category-tones";
import type { CategorySummary } from "@/shared/types/category";

export type CategoryId = string;
export type Period = "صبح" | "ظهر" | "عصر" | "شب";

export type Category = {
  id: CategoryId;
  label: string;
  icon: IconComponent;
  tone: CategoryTone;
};

/** Builds the client category list from the database-backed categories. */
export function buildCategories(apiCategories: CategorySummary[]): Category[] {
  return apiCategories.map((category) => ({
    id: category.id,
    label: category.label,
    icon: getCategoryIcon(category.icon),
    tone: normalizeCategoryTone(category.tone),
  }));
}

export type Reminder = {
  id: string;
  category: CategoryId;
  title: string;
  description: string;
  time: string;
  period: Period;
  done: boolean;
};
