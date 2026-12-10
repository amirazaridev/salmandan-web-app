"use client";

import { Controller, useWatch, type UseFormReturn } from "react-hook-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { CalendarCheckIcon } from "@hugeicons/core-free-icons";

import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { getJalaliDateParts, shiftDayKey } from "@/shared/lib/date";
import {
  REMINDER_RANGE_DAYS,
  type ReminderRange,
} from "@/features/reminders/domain/reminder-range";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

type ReminderRangeFieldProps = {
  form: UseFormReturn<ReminderFormValues>;
  dayKey: string;
  isToday: boolean;
};

type RangeOption = {
  value: ReminderRange;
  label: string;
};

function buildRangeOptions(isToday: boolean): RangeOption[] {
  return [
    {
      value: "day",
      label: isToday ? REMINDER_COPY.rangeDay : REMINDER_COPY.rangeDayOther,
    },
    { value: "week", label: REMINDER_COPY.rangeWeek },
    { value: "month", label: REMINDER_COPY.rangeMonth },
  ];
}

function formatShortDay(dayKey: string): string {
  const { day, month } = getJalaliDateParts(dayKey);
  return `${day} ${month}`;
}

export function ReminderRangeField({
  form,
  dayKey,
  isToday,
}: ReminderRangeFieldProps) {
  const range = useWatch({ control: form.control, name: "range" });
  const days = REMINDER_RANGE_DAYS[range];

  const hint =
    days > 1
      ? REMINDER_COPY.rangeHint(
          days,
          formatShortDay(shiftDayKey(dayKey, days - 1)),
        )
      : null;

  return (
    <div className="space-y-2">
      <Label
        htmlFor="reminder-range"
        className="text-foreground-strong flex items-center gap-1.5 text-sm font-medium"
      >
        <HugeiconsIcon
          icon={CalendarCheckIcon}
          className="text-primary-600 size-4"
          strokeWidth={1.8}
        />
        {REMINDER_COPY.rangeField}
      </Label>

      <Controller
        control={form.control}
        name="range"
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              id="reminder-range"
              variant="primary"
              className="w-full"
              aria-label={REMINDER_COPY.rangeField}
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {buildRangeOptions(isToday).map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      {hint ? (
        <p className="text-subtle-foreground text-[11px]">{hint}</p>
      ) : null}
    </div>
  );
}
