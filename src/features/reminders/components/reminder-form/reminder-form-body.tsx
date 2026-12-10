"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { Form } from "@/shared/components/ui/form";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { parseTimeValue } from "@/shared/lib/time";
import type { Category, Reminder } from "@/features/reminders/domain/reminders";
import type { ReminderFormPayload } from "@/features/reminders/domain/types";
import {
  reminderFormSchema,
  type ReminderFormValues,
} from "@/features/reminders/schemas/reminder.schema";

import { ReminderCategoryField } from "./reminder-category-field";
import { ReminderDescriptionField } from "./reminder-description-field";
import { ReminderRangeField } from "./reminder-range-field";
import { ReminderTimeField } from "./reminder-time-field";
import { ReminderTitleField } from "./reminder-title-field";

const DEFAULT_TIME = { hour: 8, minute: 0 } as const;

type ReminderFormBodyProps = {
  categories: Category[];
  reminder?: Reminder | null;
  isEditing: boolean;
  isToday: boolean;
  dayKey: string;
  open: boolean;
  onSubmit: (payload: ReminderFormPayload) => void | Promise<void>;
  onCancel: () => void;
};

function getDefaultValues(
  reminder: Reminder | null | undefined,
  categories: Category[],
): ReminderFormValues {
  if (reminder) {
    const { hour, minute } = parseTimeValue(reminder.time);

    return {
      title: reminder.title,
      description: reminder.description,
      category: reminder.category,
      hour: String(hour),
      minute: String(minute),
      range: "day",
    };
  }

  return {
    title: "",
    description: "",
    category: categories[0]?.id ?? "",
    hour: String(DEFAULT_TIME.hour),
    minute: String(DEFAULT_TIME.minute),
    range: "day",
  };
}

export function ReminderFormBody({
  categories,
  reminder,
  isEditing,
  isToday,
  dayKey,
  open,
  onSubmit,
  onCancel,
}: ReminderFormBodyProps) {
  const form = useForm<ReminderFormValues>({
    resolver: zodResolver(reminderFormSchema),
    defaultValues: getDefaultValues(reminder, categories),
  });

  const { reset } = form;

  useEffect(() => {
    if (!open) return;

    reset(getDefaultValues(reminder, categories));
  }, [open, reminder, categories, reset]);

  const handleValid = async (values: ReminderFormValues) => {
    await onSubmit({
      title: values.title.trim(),
      description: values.description?.trim() ?? "",
      category: values.category,
      hour: Number(values.hour),
      minute: Number(values.minute),
      range: values.range,
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleValid)}
        className="flex flex-col gap-5"
        noValidate
      >
        <ReminderTitleField control={form.control} />

        <ReminderCategoryField form={form} categories={categories} />

        <ReminderTimeField form={form} />

        {isEditing ? null : (
          <ReminderRangeField form={form} dayKey={dayKey} isToday={isToday} />
        )}

        <ReminderDescriptionField control={form.control} />

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            size="full"
            className="h-15 flex-1 py-2 text-sm"
            onClick={onCancel}
          >
            {REMINDER_COPY.cancel}
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="full"
            className="h-15 flex-1 py-2 text-sm"
            disabled={form.formState.isSubmitting}
          >
            <HugeiconsIcon
              icon={isEditing ? Tick02Icon : Add01Icon}
              className="size-5"
              strokeWidth={2.2}
            />

            {isEditing
              ? REMINDER_COPY.saveChanges
              : REMINDER_COPY.submitReminder}
          </Button>
        </div>
      </form>
    </Form>
  );
}
