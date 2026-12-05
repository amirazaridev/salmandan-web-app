import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  BodyPartMuscleIcon,
  BookOpen01Icon,
  BrainIcon,
  FlowerIcon,
  GlassWaterIcon,
  HeartCheckIcon,
  PillIcon,
  UserGroupIcon,
  WalkingIcon,
} from "@hugeicons/core-free-icons";

export type IconComponent = ComponentProps<typeof HugeiconsIcon>["icon"];

export const CATEGORY_ICONS = {
  pill: PillIcon,
  walking: WalkingIcon,
  water: GlassWaterIcon,
  muscle: BodyPartMuscleIcon,
  users: UserGroupIcon,
  brain: BrainIcon,
  flower: FlowerIcon,
  heart: HeartCheckIcon,
  book: BookOpen01Icon,
  default: BookOpen01Icon,
} satisfies Record<string, IconComponent>;

export type CategoryIconName = keyof typeof CATEGORY_ICONS;

export function getCategoryIcon(name?: string | null): IconComponent {
  if (name && name in CATEGORY_ICONS) {
    return CATEGORY_ICONS[name as CategoryIconName];
  }

  return CATEGORY_ICONS.default;
}
