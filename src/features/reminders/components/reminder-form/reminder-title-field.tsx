"use client";

import type { Control } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { REMINDER_COPY } from "@/shared/constants/messages";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

type ReminderTitleFieldProps = {
  control: Control<ReminderFormValues>;
};

export function ReminderTitleField({ control }: ReminderTitleFieldProps) {
  return (
    <FormField
      control={control}
      name="title"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-foreground-strong">
            {REMINDER_COPY.titleField}
          </FormLabel>

          <FormControl>
            <Input
              {...field}
              placeholder={REMINDER_COPY.titlePlaceholder}
              autoComplete="off"
              className="h-12 rounded-2xl border-white/80 bg-white/80 px-4 text-base shadow-xs"
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
