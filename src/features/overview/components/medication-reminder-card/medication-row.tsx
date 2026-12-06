import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/shared/lib/utils";
import type { TodayMedications } from "@/features/reminders/domain/types";

export type MedicationItem = TodayMedications["items"][number];

export function MedicationRow({ medication }: { medication: MedicationItem }) {
  const { done } = medication;

  return (
    <div className="xs:gap-2.5 flex items-center gap-2 py-2.5">
      <HugeiconsIcon
        icon={done ? Tick02Icon : Clock01Icon}
        className={cn(
          "size-4.5 shrink-0",
          done ? "text-success" : "text-primary-600",
        )}
        strokeWidth={done ? 2.6 : 1.8}
      />
      <span className="text-foreground-strong min-w-0 flex-1 truncate text-xs font-semibold lg:text-sm">
        {medication.title}
      </span>
      <span
        aria-hidden="true"
        className="bg-primary-200/70 h-4 w-px shrink-0"
      />
      <span className="text-subtle-foreground shrink-0 text-xs lg:text-sm">
        ساعت {medication.time} {medication.period}
      </span>
    </div>
  );
}
