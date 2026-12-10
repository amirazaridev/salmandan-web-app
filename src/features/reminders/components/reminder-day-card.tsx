"use client";

import { useMemo } from "react";

import { cn } from "@/shared/lib/utils";
import { formatJalaliLong, getJalaliDateParts } from "@/shared/lib/date";

type ReminderDayCardProps = {
  dayKey: string;
  selected: boolean;
  isToday: boolean;
  distance: number;
  onSelect: () => void;
};

function getDepthClasses(distance: number): string {
  if (distance <= 1) return "scale-100 opacity-100";
  if (distance === 2) return "scale-90 opacity-60";
  return "scale-75 opacity-40";
}

export function ReminderDayCard({
  dayKey,
  selected,
  isToday,
  distance,
  onSelect,
}: ReminderDayCardProps) {
  const { weekday, day, month } = useMemo(
    () => getJalaliDateParts(dayKey),
    [dayKey],
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${formatJalaliLong(dayKey)}${isToday ? " (امروز)" : ""}`}
      aria-current={selected ? "date" : undefined}
      className={cn(
        "sm:rounded-card flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border select-none sm:gap-1",
        "ease-standard transform-gpu transition-all duration-300",
        "focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        selected
          ? "border-primary-600/50 from-primary-500 via-primary-600 to-primary-700 shadow-primary h-full scale-100 bg-linear-to-b opacity-100"
          : cn(
              "to-primary-100/45 hover:border-primary-200/80 h-21 border-white/60 bg-linear-to-b from-white/80 via-white/55 shadow-xs hover:from-white/95",
              getDepthClasses(distance),
            ),
        isToday && !selected && "border-primary-300 ring-primary-300/60 ring-1",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "text-[10px] leading-none font-bold tracking-widest",
          selected ? "text-white/75" : "text-subtle-foreground",
        )}
      >
        {month}
      </span>

      <span
        className={cn(
          "text-xs leading-4 font-semibold sm:leading-none",
          selected ? "text-white" : "text-foreground-strong",
        )}
      >
        {weekday}
      </span>

      <span
        className={cn(
          "text-lg leading-5 font-bold sm:leading-none",
          selected ? "text-white" : "text-foreground-strong",
        )}
      >
        {day}
      </span>
    </button>
  );
}
