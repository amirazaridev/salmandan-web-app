"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon } from "@hugeicons/core-free-icons";

import { REMINDER_COPY } from "@/shared/constants/messages";
import {
  formatTimeValue,
  isValidTimeParts,
  MAX_HOUR,
  MAX_MINUTE,
  periodFromHour,
} from "@/shared/lib/time";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

import { ReminderTimeInput } from "./reminder-time-input";

type ReminderTimeFieldProps = {
  form: UseFormReturn<ReminderFormValues>;
};

export function ReminderTimeField({ form }: ReminderTimeFieldProps) {
  const hourValue = useWatch({ control: form.control, name: "hour" });
  const minuteValue = useWatch({ control: form.control, name: "minute" });

  const parsedHour = Number(hourValue);
  const parsedMinute = Number(minuteValue);

  const hasValidTime =
    hourValue.trim() !== "" &&
    minuteValue.trim() !== "" &&
    isValidTimeParts(parsedHour, parsedMinute);

  const previewTime = hasValidTime
    ? formatTimeValue(parsedHour, parsedMinute)
    : null;
  const period = hasValidTime ? periodFromHour(parsedHour) : null;

  return (
    <fieldset>
      <legend className="text-foreground-strong mb-2 flex items-center gap-1.5 text-sm font-medium">
        <HugeiconsIcon
          icon={Clock01Icon}
          className="text-primary-600 size-4"
          strokeWidth={1.8}
        />
        {REMINDER_COPY.timeField}
      </legend>

      <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2">
        <ReminderTimeInput
          form={form}
          name="minute"
          id="reminder-minute"
          label={REMINDER_COPY.minuteField}
          max={MAX_MINUTE}
        />

        <span
          aria-hidden="true"
          className="text-subtle-foreground pt-8 text-xl font-bold"
        >
          :
        </span>

        <ReminderTimeInput
          form={form}
          name="hour"
          id="reminder-hour"
          label={REMINDER_COPY.hourField}
          max={MAX_HOUR}
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-subtle-foreground text-[11px]">
          {REMINDER_COPY.timeHint}
        </p>

        {previewTime && period ? (
          <span className="bg-primary-50 text-primary-700 rounded-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold">
            <HugeiconsIcon
              icon={Clock01Icon}
              className="size-3.5"
              strokeWidth={1.9}
            />
            {previewTime} {period}
          </span>
        ) : null}
      </div>
    </fieldset>
  );
}
