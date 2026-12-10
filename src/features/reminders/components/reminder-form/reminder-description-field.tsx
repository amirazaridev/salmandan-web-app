"use client";

import type { Control } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Textarea } from "@/shared/components/ui/textarea";
import { REMINDER_COPY } from "@/shared/constants/messages";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

type ReminderDescriptionFieldProps = {
  control: Control<ReminderFormValues>;
};

export function ReminderDescriptionField({
  control,
}: ReminderDescriptionFieldProps) {
  return (
    <FormField
      control={control}
      name="description"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-foreground-strong">
            {REMINDER_COPY.descriptionField}{" "}
            <span className="text-subtle-foreground font-normal">
              {REMINDER_COPY.descriptionOptional}
            </span>
          </FormLabel>

          <FormControl>
            <Textarea
              {...field}
              rows={3}
              placeholder={REMINDER_COPY.descriptionPlaceholder}
              className="rounded-2xl border-white/80 bg-white/80 px-4 py-3 text-base shadow-xs"
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
