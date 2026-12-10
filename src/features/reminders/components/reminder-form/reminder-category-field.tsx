"use client";

import { Controller, type UseFormReturn } from "react-hook-form";
import { HugeiconsIcon } from "@hugeicons/react";

import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { CATEGORY_TONE_STYLES } from "@/shared/constants/category-tones";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { cn } from "@/shared/lib/utils";
import type { Category } from "@/features/reminders/domain/reminders";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

type ReminderCategoryFieldProps = {
  form: UseFormReturn<ReminderFormValues>;
  categories: Category[];
};

export function ReminderCategoryField({
  form,
  categories,
}: ReminderCategoryFieldProps) {
  return (
    <Controller
      control={form.control}
      name="category"
      render={({ field, fieldState }) => (
        <fieldset>
          <legend className="text-foreground-strong mb-2 text-sm font-medium">
            {REMINDER_COPY.categoryField}
          </legend>

          <RadioGroup
            value={field.value}
            onValueChange={(value) => {
              field.onChange(value);
              field.onBlur();
            }}
            aria-label={REMINDER_COPY.categoryField}
            aria-invalid={fieldState.invalid}
            className="grid grid-cols-3 gap-2"
          >
            {categories.map((category) => (
              <RadioGroupItem
                key={category.id}
                value={category.id}
                className={cn(
                  "group flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-2 text-xs font-bold transition-all duration-300 outline-none active:scale-95",
                  "text-primary-700 hover:border-primary-300 border-white/80 bg-white/70 hover:bg-white",
                  "data-[state=checked]:border-primary-500 data-[state=checked]:from-primary-500 data-[state=checked]:via-primary-600 data-[state=checked]:to-primary-700 data-[state=checked]:shadow-primary data-[state=checked]:bg-linear-to-b data-[state=checked]:text-white",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full",
                    CATEGORY_TONE_STYLES[category.tone].formIcon,
                    "group-data-[state=checked]:bg-white/20",
                  )}
                >
                  <HugeiconsIcon
                    icon={category.icon}
                    className="size-5"
                    strokeWidth={1.8}
                  />
                </span>

                {category.label}
              </RadioGroupItem>
            ))}
          </RadioGroup>

          {fieldState.error?.message ? (
            <p
              role="alert"
              className="text-destructive mt-2 text-xs font-medium"
            >
              {fieldState.error.message}
            </p>
          ) : null}
        </fieldset>
      )}
    />
  );
}
