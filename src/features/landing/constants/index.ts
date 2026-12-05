import {
  Book02Icon,
  ClipboardListIcon,
  PillIcon,
} from "@hugeicons/core-free-icons";
import { IconSvgElement } from "@hugeicons/react";

export type Feature = {
  title: string;
  description: string;
  icon: IconSvgElement;
};

export const FEATURES: Feature[] = [
  {
    title: "ثبت و پیگیری علائم",
    description: "درد، خستگی و سایر علائم خود را به سادگی ثبت کنید.",
    icon: ClipboardListIcon,
  },
  {
    title: "یادآوری مصرف دارو",
    description:
      "زمان مصرف داروها و دوز بعدی خود را همیشه به خاطر داشته باشید.",
    icon: PillIcon,
  },
  {
    title: "مطالعات مقالات",
    description: "گزارش سلامت خود را با پزشک و خانواده به اشتراک بگذارید.",
    icon: Book02Icon,
  },
];
