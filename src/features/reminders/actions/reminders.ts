"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { ApiError, apiFetch } from "@/server/http/api-server";
import { getReminderDay } from "@/features/reminders/lib/api";
import type { Reminder } from "@/features/reminders/data/reminders";

const writeSchema = z.object({
  title: z.string().trim().min(1, "نام برنامه را وارد کنید.").max(60),
  description: z.string().trim().max(200).optional().default(""),
  category: z.enum(["pill", "activity", "nutrition"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ نامعتبر است."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "ساعت نامعتبر است."),
});

const patchSchema = writeSchema.partial().extend({
  done: z.boolean().optional(),
});

export type ReminderWriteInput = z.infer<typeof writeSchema>;
export type ReminderPatchInput = z.infer<typeof patchSchema>;

export type ReminderActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string; errors?: Record<string, string[]> };

function fail(error: unknown): ReminderActionResult<never> {
  if (error instanceof ApiError) {
    return { ok: false, message: error.message, errors: error.errors };
  }

  return {
    ok: false,
    message: "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.",
  };
}

function invalid(error: z.ZodError): ReminderActionResult<never> {
  const errors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] = [...(errors[key] ?? []), issue.message];
  }

  return { ok: false, message: "ورودی‌های برنامه معتبر نیستند.", errors };
}

function revalidateReminders(): void {
  revalidatePath("/dashboard/reminders");
}

export async function getRemindersForDateAction(
  date: string,
): Promise<ReminderActionResult<Reminder[]>> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, message: "تاریخ نامعتبر است." };
  }

  try {
    const day = await getReminderDay(date);
    return { ok: true, data: day.items };
  } catch (error) {
    return fail(error);
  }
}

export async function createReminderAction(
  input: ReminderWriteInput,
): Promise<ReminderActionResult<Reminder>> {
  const parsed = writeSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  try {
    const { data } = await apiFetch<Reminder>("/reminders", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });
    revalidateReminders();
    return { ok: true, data };
  } catch (error) {
    return fail(error);
  }
}

export async function updateReminderAction(
  id: string,
  patch: ReminderPatchInput,
): Promise<ReminderActionResult<Reminder>> {
  if (!/^\d+$/.test(id)) {
    return { ok: false, message: "شناسه برنامه معتبر نیست." };
  }

  const parsed = patchSchema.safeParse(patch);
  if (!parsed.success) return invalid(parsed.error);
  if (Object.keys(parsed.data).length === 0) {
    return { ok: false, message: "تغییری برای ذخیره وجود ندارد." };
  }

  try {
    const { data } = await apiFetch<Reminder>(`/reminders/${id}`, {
      method: "PATCH",
      body: JSON.stringify(parsed.data),
    });
    revalidateReminders();
    return { ok: true, data };
  } catch (error) {
    return fail(error);
  }
}

export async function deleteReminderAction(
  id: string,
): Promise<ReminderActionResult<null>> {
  if (!/^\d+$/.test(id)) {
    return { ok: false, message: "شناسه برنامه معتبر نیست." };
  }

  try {
    await apiFetch(`/reminders/${id}`, { method: "DELETE" });
    revalidateReminders();
    return { ok: true, data: null };
  } catch (error) {
    return fail(error);
  }
}
