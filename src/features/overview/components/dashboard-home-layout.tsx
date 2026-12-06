import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

export const DASHBOARD_HOME_LAYOUT_CLASSES =
  "flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8 xl:grid xl:grid-cols-12 xl:gap-5";

const AREA_CLASSES = {
  todaySymptoms: "xl:col-span-3",
  symptomsTrend: "xl:col-span-9",
  medications: "xl:col-span-6",
  suggestedArticle: "xl:col-span-6",
} as const;

export type DashboardHomeArea = keyof typeof AREA_CLASSES;

export function DashboardHomeLayout({ children }: { children: ReactNode }) {
  return <main className={DASHBOARD_HOME_LAYOUT_CLASSES}>{children}</main>;
}

export function DashboardHomeSlot({
  area,
  children,
}: {
  area: DashboardHomeArea;
  children: ReactNode;
}) {
  return <div className={cn("min-w-0", AREA_CLASSES[area])}>{children}</div>;
}
