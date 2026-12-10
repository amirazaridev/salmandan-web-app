import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, CalendarCheckIcon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { REMINDER_COPY } from "@/shared/constants/messages";

type RemindersEmptyStateProps = {
  filtered: boolean;
  canAdd: boolean;
  onAdd: () => void;
  onShowAll: () => void;
};

function getDescription(filtered: boolean, canAdd: boolean): string {
  if (filtered) return REMINDER_COPY.emptyCategoryDescription;
  if (!canAdd) return REMINDER_COPY.emptyPastDayDescription;

  return REMINDER_COPY.emptyDayDescription;
}

export function RemindersEmptyState({
  filtered,
  canAdd,
  onAdd,
  onShowAll,
}: RemindersEmptyStateProps) {
  const showAction = filtered || canAdd;

  return (
    <GlassCard
      glass="soft"
      className="flex flex-col items-center gap-2 px-4 py-10 text-center"
    >
      <span className="bg-primary-100/70 text-primary-600 flex size-12 items-center justify-center rounded-full">
        <HugeiconsIcon
          icon={filtered ? CalendarCheckIcon : Add01Icon}
          className="size-6"
          strokeWidth={1.7}
        />
      </span>

      <h2 className="text-foreground-strong text-sm font-bold">
        {filtered
          ? REMINDER_COPY.emptyCategoryTitle
          : REMINDER_COPY.emptyDayTitle}
      </h2>

      <p className="text-subtle-foreground text-xs leading-relaxed">
        {getDescription(filtered, canAdd)}
      </p>

      {showAction ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="mt-2 h-9 gap-1.5 text-xs"
          onClick={filtered ? onShowAll : onAdd}
        >
          {filtered ? null : (
            <HugeiconsIcon
              icon={Add01Icon}
              className="size-4"
              strokeWidth={2.2}
            />
          )}

          {filtered
            ? REMINDER_COPY.showAllReminders
            : REMINDER_COPY.addReminder}
        </Button>
      ) : null}
    </GlassCard>
  );
}
