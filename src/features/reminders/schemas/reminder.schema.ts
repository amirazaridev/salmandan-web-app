import { z } from "zod";

import {
  categories,
  type CategoryId,
} from "@/features/reminders/data/reminders";

const categoryIds = categories.map((category) => category.id) as [
  CategoryId,
  ...CategoryId[],
];

export const reminderFormSchema = z.object({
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
  category: z.enum(categoryIds, {
    message: "دسته‌بندی برنامه را انتخاب کنید.",
  }),
  hour: z
    .string()
    .trim()
    .min(1, "ساعت را وارد کنید.")
    .regex(/^\d{1,2}$/, "ساعت باید بین ۰ تا ۲۳ باشد.")
    .refine((value) => Number(value) >= 0 && Number(value) <= 23, {
      message: "ساعت باید بین ۰ تا ۲۳ باشد.",
    }),
  minute: z
    .string()
    .trim()
    .min(1, "دقیقه را وارد کنید.")
    .regex(/^\d{1,2}$/, "دقیقه باید بین ۰ تا ۵۹ باشد.")
    .refine((value) => Number(value) >= 0 && Number(value) <= 59, {
      message: "دقیقه باید بین ۰ تا ۵۹ باشد.",
    }),
});

export type ReminderFormValues = z.infer<typeof reminderFormSchema>;
