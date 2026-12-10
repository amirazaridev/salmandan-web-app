import { z } from "zod";

import { REMINDER_RANGES } from "@/features/reminders/domain/reminder-range";
import { MAX_HOUR, MAX_MINUTE } from "@/shared/lib/time";

export const reminderContentSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "نام برنامه را وارد کنید.")
    .max(60, "نام برنامه حداکثر ۶۰ نویسه باشد."),
  description: z
    .string()
    .trim()
    .max(200, "توضیحات حداکثر ۲۰۰ نویسه باشد.")
    .optional(),
  category: z
    .string()
    .trim()
    .min(1, "دسته‌بندی برنامه را انتخاب کنید.")
    .max(20, "دسته‌بندی برنامه معتبر نیست."),
});

type ClockUnitOptions = {
  max: number;
  requiredMessage: string;
  rangeMessage: string;
};

function clockUnitSchema({
  max,
  requiredMessage,
  rangeMessage,
}: ClockUnitOptions) {
  return z
    .string()
    .trim()
    .min(1, requiredMessage)
    .regex(/^\d{1,2}$/, rangeMessage)
    .refine((value) => Number(value) >= 0 && Number(value) <= max, {
      message: rangeMessage,
    });
}

export const reminderFormSchema = reminderContentSchema.extend({
  hour: clockUnitSchema({
    max: MAX_HOUR,
    requiredMessage: "ساعت را وارد کنید.",
    rangeMessage: "ساعت باید بین ۰ تا ۲۳ باشد.",
  }),
  minute: clockUnitSchema({
    max: MAX_MINUTE,
    requiredMessage: "دقیقه را وارد کنید.",
    rangeMessage: "دقیقه باید بین ۰ تا ۵۹ باشد.",
  }),
  range: z.enum(REMINDER_RANGES),
});

export type ReminderContent = z.infer<typeof reminderContentSchema>;
export type ReminderFormValues = z.infer<typeof reminderFormSchema>;
