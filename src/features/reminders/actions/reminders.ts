"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { loadReminderDay } from "@/features/reminders/domain/load-reminders";
import { getRequiredUser } from "@/server/auth/session";
import {
  createReminder,
  deleteReminder,
  updateReminder,
} from "@/features/reminders/server/reminder.repository";
import { REMINDER_MESSAGES } from "@/shared/constants/messages";
import { normalizeTime, periodFromTime } from "@/shared/lib/time";
import type { ActionResult } from "@/shared/types/action-result";
import type { Reminder } from "@/shared/types/reminder";

const writeSchema = z.object({
  title: z.string().trim().min(1, "نام برنامه را وارد کنید.").max(60),
  description: z.string().trim().max(200).optional().default(""),
  category: z
    .string()
    .trim()
    .min(1, "دسته‌بندی برنامه را انتخاب کنید.")
    .max(20),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, REMINDER_MESSAGES.invalidDate),
  time: z.string().regex(/^\d{1,2}:\d{2}$/, REMINDER_MESSAGES.invalidTime),
});

const patchSchema = writeSchema.partial().extend({
  done: z.boolean().optional(),
});

export type ReminderWriteInput = z.infer<typeof writeSchema>;
export type ReminderPatchInput = z.infer<typeof patchSchema>;

export type ReminderActionResult<T> = ActionResult<T>;

function invalid(error: z.ZodError): ActionResult<never> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }

  return { ok: false, message: REMINDER_MESSAGES.invalidForm, errors };
}

function revalidateReminders(): void {
  revalidatePath("/dashboard/reminders");
  revalidatePath("/dashboard");
}

export async function getRemindersForDateAction(
  date: string,
): Promise<ReminderActionResult<Reminder[]>> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, message: REMINDER_MESSAGES.invalidDate };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const day = await loadReminderDay(auth.user.id, date);
  return { ok: true, data: day.items };
}

export async function createReminderAction(
  input: ReminderWriteInput,
): Promise<ReminderActionResult<Reminder>> {
  const parsed = writeSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const time = normalizeTime(parsed.data.time);
  if (!time) {
    return { ok: false, message: REMINDER_MESSAGES.invalidTime };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const reminder = await createReminder(auth.user.id, {
    ...parsed.data,
    time,
    period: periodFromTime(time),
  });

  if (!reminder) {
    return { ok: false, message: REMINDER_MESSAGES.invalidCategory };
  }

  revalidateReminders();
  return { ok: true, data: reminder };
}

export async function updateReminderAction(
  id: string,
  patch: ReminderPatchInput,
): Promise<ReminderActionResult<Reminder>> {
  if (!/^\d+$/.test(id)) {
    return { ok: false, message: REMINDER_MESSAGES.invalidId };
  }

  const parsed = patchSchema.safeParse(patch);
  if (!parsed.success) return invalid(parsed.error);
  if (Object.keys(parsed.data).length === 0) {
    return { ok: false, message: REMINDER_MESSAGES.nothingToSave };
  }

  const time =
    parsed.data.time === undefined
      ? undefined
      : normalizeTime(parsed.data.time);

  if (time === null) {
    return { ok: false, message: REMINDER_MESSAGES.invalidTime };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const reminder = await updateReminder(auth.user.id, Number(id), {
    ...parsed.data,
    ...(time ? { time, period: periodFromTime(time) } : {}),
  });

  if (!reminder) {
    return { ok: false, message: REMINDER_MESSAGES.notFound };
  }

  revalidateReminders();
  return { ok: true, data: reminder };
}

export async function deleteReminderAction(
  id: string,
): Promise<ReminderActionResult<null>> {
  if (!/^\d+$/.test(id)) {
    return { ok: false, message: REMINDER_MESSAGES.invalidId };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const deleted = await deleteReminder(auth.user.id, Number(id));

  if (!deleted) {
    return { ok: false, message: REMINDER_MESSAGES.notFound };
  }

  revalidateReminders();
  return { ok: true, data: null };
}
