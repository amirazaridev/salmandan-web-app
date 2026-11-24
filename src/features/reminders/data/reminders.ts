import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  GlassWaterIcon,
  PillIcon,
  WalkingIcon,
} from "@hugeicons/core-free-icons";

type Icon = ComponentProps<typeof HugeiconsIcon>["icon"];

export type CategoryId = "pill" | "activity" | "nutrition";
export type CategoryTone = "blue" | "green" | "orange";
export type Period = "صبح" | "ظهر" | "عصر" | "شب";

export type Category = {
  id: CategoryId;
  label: string;
  icon: Icon;
  tone: CategoryTone;
};

/** Plain, serializable payload returned by GET /reminder-categories. */
export type ApiCategory = { id: string; label: string; tone: string };

export const CATEGORY_IDS: readonly CategoryId[] = [
  "pill",
  "activity",
  "nutrition",
];

const categoryIcons: Record<CategoryId, Icon> = {
  pill: PillIcon,
  activity: WalkingIcon,
  nutrition: GlassWaterIcon,
};

const categoryTones: Record<CategoryId, CategoryTone> = {
  pill: "blue",
  activity: "green",
  nutrition: "orange",
};

export function buildCategories(apiCategories: ApiCategory[]): Category[] {
  return CATEGORY_IDS.flatMap((id) => {
    const category = apiCategories.find((item) => item.id === id);
    if (!category) return [];

    const tone: CategoryTone =
      category.tone === "green" || category.tone === "orange"
        ? category.tone
        : categoryTones[id];

    return [
      { id, label: category.label, icon: categoryIcons[id], tone },
    ];
  });
}

export type Reminder = {
  id: string;
  takeId: string;
  category: CategoryId;
  title: string;
  description: string;
  time: string;
  period: Period;
  done: boolean;
};
