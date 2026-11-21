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
  id: string;
  category: CategoryId;
  title: string;
  description: string;
  time: string;
  period: "صبح" | "ظهر" | "عصر" | "شب";
  done: boolean;
};

export const reminders: Reminder[] = [
  {
    id: "morning-stretch",
    category: "activity",
    title: "کشش ملایم",
    description: "به مدت ۱۰ دقیقه",
    time: "۷:۰۰",
    period: "صبح",
    done: false,
  },
  {
    id: "morning-pill",
    category: "pill",
    title: "مصرف دارو",
    description: "قرص مکمل - ۱ عدد",
    time: "۸:۰۰",
    period: "صبح",
    done: true,
  },
  {
    id: "water-intake",
    category: "nutrition",
    title: "نوشیدن آب",
    description: "۸ لیوان در طول روز",
    time: "۱۰:۰۰",
    period: "صبح",
    done: true,
  },
  {
    id: "daily-walk",
    category: "activity",
    title: "پیادهروی روزانه",
    description: "به مدت ۳۰ دقیقه",
    time: "۱۱:۰۰",
    period: "صبح",
    done: true,
  },
  {
    id: "light-lunch",
    category: "nutrition",
    title: "وعده غذایی سبک",
    description: "ناهار با پروتئین کافی",
    time: "۱۳:۰۰",
    period: "ظهر",
    done: false,
  },
  {
    id: "healthy-snack",
    category: "nutrition",
    title: "میانوعده مغذی",
    description: "یک دانه میوه یا مغز",
    time: "۱۶:۰۰",
    period: "عصر",
    done: false,
  },
  {
    id: "evening-pill",
    category: "pill",
    title: "مصرف دارو",
    description: "قرص شیمیدرمانی - ۱ عدد",
    time: "۱۷:۰۰",
    period: "عصر",
    done: true,
  },
  {
    id: "breathing-exercise",
    category: "activity",
    title: "تمرین تنفسی",
    description: "به مدت ۱۰ دقیقه",
    time: "۲۰:۰۰",
    period: "شب",
    done: false,
  },
];

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function formatPersianDate(date: Date): string {
  const parts = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).formatToParts(date);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";

  return `${part("weekday")} ${part("day")} ${part("month")} ${part("year")}`;
}
