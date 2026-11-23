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

export const categories: Category[] = [
  { id: "pill", label: "قرص", icon: PillIcon, tone: "blue" },
  { id: "activity", label: "فعالیت", icon: WalkingIcon, tone: "green" },
  {
    id: "nutrition",
    label: "آب/تغذیه",
    icon: GlassWaterIcon,
    tone: "orange",
  },
];

export type Reminder = {
  /** Slug returned as `id` by the API. Used as a stable React key. */
  id: string;
  /** Numeric medication id required by `/medications/{id}/taken`. */
  takeId: number;
  category: CategoryId;
  title: string;
  description: string;
  time: string;
  period: Period;
  done: boolean;
};

