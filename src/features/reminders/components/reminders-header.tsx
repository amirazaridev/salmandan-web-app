import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, CalendarCheckIcon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { formatJalaliLong } from "@/shared/lib/date";

type RemindersHeaderProps = {
  isTodaySelected: boolean;
  selectedDayKey: string;
  canAdd: boolean;
  onAdd: () => void;
  onBackToToday: () => void;
};

export function RemindersHeader({
  isTodaySelected,
  selectedDayKey,
  canAdd,
  onAdd,
  onBackToToday,
}: RemindersHeaderProps) {
  return (
    <header className="text-center">
      <div className="grid grid-cols-3 items-center">
        <div className="flex justify-start ps-5">
          {canAdd ? (
            <Button
              type="button"
              variant="primary"
              size="lg"
              className="p-3"
              aria-label={REMINDER_COPY.addReminder}
              onClick={onAdd}
            >
              <HugeiconsIcon
                icon={Add01Icon}
                className="size-4.5 sm:size-6"
                strokeWidth={2.2}
              />
            </Button>
          ) : null}
        </div>

        <div className="flex items-center justify-center gap-1">
          <h1 className="text-foreground-strong text-center text-xl font-bold lg:text-3xl">
            {isTodaySelected ? (
              REMINDER_COPY.todayTitle
            ) : (
              <span suppressHydrationWarning>
                {formatJalaliLong(selectedDayKey)}
              </span>
            )}
          </h1>

          {isTodaySelected ? null : (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={REMINDER_COPY.backToToday}
              onClick={onBackToToday}
            >
              <HugeiconsIcon
                icon={CalendarCheckIcon}
                className="text-primary-600 size-5"
                strokeWidth={1.7}
              />
            </Button>
          )}
        </div>

        <div aria-hidden="true" />
      </div>

      <p className="text-subtle-foreground mt-1 text-xs lg:text-sm">
        {REMINDER_COPY.subtitle}
      </p>
    </header>
  );
}
