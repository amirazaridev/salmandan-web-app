import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

export const REMINDERS_LAYOUT_CLASSES =
  "flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8";

const SECTION_CLASSES = "lg:col-span-12";

export function RemindersLayout({ children }: { children: ReactNode }) {
  return <main className={REMINDERS_LAYOUT_CLASSES}>{children}</main>;
}

export function RemindersSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(SECTION_CLASSES, className)}>{children}</div>;
}
