"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { loadReminderDay } from "@/features/reminders/domain/load-reminders";
import { MAX_REMINDER_RANGE_DAYS } from "@/features/reminders/domain/reminder-range";
import type { ReminderSeriesItem } from "@/features/reminders/domain/types";
import { reminderContentSchema } from "@/features/reminders/schemas/reminder.schema";
import { getRequiredUser } from "@/server/auth/session";
import { logError } from "@/server/logger";
import {
  createReminderSeries,
  deleteReminder,
  updateReminder,
  type ReminderMutation,
} from "@/features/reminders/server/reminder.repository";
import {
  COMMON_MESSAGES,
  REMINDER_MESSAGES,
} from "@/shared/constants/messages";
import { HOME_HREF } from "@/shared/constants/nav-items";
import { buildDaySpan } from "@/shared/lib/date";
import { toZodFieldErrors } from "@/shared/lib/form-errors";
import { normalizeTime, periodFromTime, TIME_PATTERN } from "@/shared/lib/time";
import {
  DAY_KEY_PATTERN,
  isDayKey,
  isNumericId,
} from "@/shared/lib/validation";
import type { ActionResult } from "@/shared/types/action-result";
import type { Reminder } from "@/shared/types/reminder";

const REMINDERS_PATH = "/dashboard/reminders";

const writeSchema = reminderContentSchema.extend({
  date: z.string().regex(DAY_KEY_PATTERN, REMINDER_MESSAGES.invalidDate),
  time: z.string().regex(TIME_PATTERN, REMINDER_MESSAGES.invalidTime),
});

const patchSchema = writeSchema.partial().extend({
  done: z.boolean().optional(),
});

const seriesSchema = writeSchema.extend({
  days: z.number().int().min(1).max(MAX_REMINDER_RANGE_DAYS),
});

export type ReminderWriteInput = z.infer<typeof writeSchema>;
export type ReminderPatchInput = z.infer<typeof patchSchema>;
export type ReminderSeriesInput = z.infer<typeof seriesSchema>;

function invalid(error: z.ZodError): ActionResult<never> {
  return {
    ok: false,
    message: REMINDER_MESSAGES.invalidForm,
    errors: toZodFieldErrors(error),
  };
}

function failureMessage(
  mutation: Extract<ReminderMutation, { ok: false }>,
): string {
  return mutation.reason === "invalidCategory"
    ? REMINDER_MESSAGES.invalidCategory
    : REMINDER_MESSAGES.notFound;
}

function revalidateReminders(): void {
  revalidatePath(REMINDERS_PATH);
  revalidatePath(HOME_HREF);
}

export async function getRemindersForDateAction(
  date: string,
): Promise<ActionResult<Reminder[]>> {
  if (!isDayKey(date)) {
    return { ok: false, message: REMINDER_MESSAGES.invalidDate };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  try {
    const day = await loadReminderDay(auth.user.id, date);
    return { ok: true, data: day.items };
  } catch (error) {
    logError("reminders.list", error, { userId: auth.user.id, date });
    return { ok: false, message: COMMON_MESSAGES.unexpectedError };
  }
}

export async function createReminderSeriesAction(
  input: ReminderSeriesInput,
): Promise<ActionResult<ReminderSeriesItem[]>> {
  const parsed = seriesSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const time = normalizeTime(parsed.data.time);
  if (!time) {
    return { ok: false, message: REMINDER_MESSAGES.invalidTime };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  try {
    const dates = buildDaySpan(parsed.data.date, parsed.data.days);

    const mutation = await createReminderSeries(
      auth.user.id,
      {
        category: parsed.data.category,
        title: parsed.data.title,
        description: parsed.data.description,
        date: parsed.data.date,
        time,
        period: periodFromTime(time),
      },
      dates,
    );

    if (!mutation.ok) {
      return { ok: false, message: REMINDER_MESSAGES.invalidCategory };
    }

    revalidateReminders();
    return { ok: true, data: mutation.items };
  } catch (error) {
    logError("reminders.create", error, { userId: auth.user.id });
    return { ok: false, message: COMMON_MESSAGES.unexpectedError };
  }
}

export async function updateReminderAction(
  id: string,
  patch: ReminderPatchInput,
): Promise<ActionResult<Reminder>> {
  if (!isNumericId(id)) {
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

  try {
    const mutation = await updateReminder(auth.user.id, id, {
      ...parsed.data,
      ...(time ? { time, period: periodFromTime(time) } : {}),
    });

    if (!mutation.ok) {
      return { ok: false, message: failureMessage(mutation) };
    }

    revalidateReminders();
    return { ok: true, data: mutation.reminder };
  } catch (error) {
    logError("reminders.update", error, { userId: auth.user.id, id });
    return { ok: false, message: COMMON_MESSAGES.unexpectedError };
  }
}

export async function deleteReminderAction(
  id: string,
): Promise<ActionResult<null>> {
  if (!isNumericId(id)) {
    return { ok: false, message: REMINDER_MESSAGES.invalidId };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  try {
    const deleted = await deleteReminder(auth.user.id, id);

    if (!deleted) {
      return { ok: false, message: REMINDER_MESSAGES.notFound };
    }

    revalidateReminders();
    return { ok: true, data: null };
  } catch (error) {
    logError("reminders.delete", error, { userId: auth.user.id, id });
    return { ok: false, message: COMMON_MESSAGES.unexpectedError };
  }
}
