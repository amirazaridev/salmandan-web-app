import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/server/db/prisma";
import type { CategorySummary } from "@/shared/types/category";
import type { Reminder } from "@/shared/types/reminder";
import { dayKeyToUtcDate } from "@/shared/lib/date";
import { periodFromTime } from "@/shared/lib/time";

export type CreateReminderParams = {
  category: string;
  title: string;
  description?: string;
  date: string;
  time: string;
  period: string;
  done?: boolean;
};

export type UpdateReminderParams = Partial<CreateReminderParams>;

type ReminderWithCategory = Prisma.ReminderGetPayload<{
  include: { category: { select: { slug: true } } };
}>;

function toId(id: string | number): number | null {
  const parsed = typeof id === "number" ? id : Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function mapReminder(reminder: ReminderWithCategory): Reminder {
  return {
    id: String(reminder.id),
    category: reminder.category.slug,
    title: reminder.title,
    description: reminder.description ?? "",
    time: reminder.time,
    period: periodFromTime(reminder.time),
    done: reminder.isDone,
  };
}

export async function listReminderCategories(): Promise<CategorySummary[]> {
  const categories = await prisma.reminderCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return categories.map((category) => ({
    id: category.slug,
    label: category.label,
    icon: category.icon,
    tone: category.tone,
  }));
}

export async function listRemindersForDate(
  userId: number,
  dayKey: string,
): Promise<Reminder[]> {
  const reminders = await prisma.reminder.findMany({
    where: { userId, date: dayKeyToUtcDate(dayKey) },
    orderBy: [{ time: "asc" }, { id: "asc" }],
    include: { category: { select: { slug: true } } },
  });

  return reminders.map(mapReminder);
}

export async function createReminder(
  userId: number,
  input: CreateReminderParams,
): Promise<Reminder | null> {
  const category = await prisma.reminderCategory.findUnique({
    where: { slug: input.category },
    select: { id: true },
  });

  if (!category) return null;

  const reminder = await prisma.reminder.create({
    data: {
      userId,
      categoryId: category.id,
      title: input.title,
      description: input.description || null,
      date: dayKeyToUtcDate(input.date),
      time: input.time,
      period: input.period,
      isDone: input.done ?? false,
    },
    include: { category: { select: { slug: true } } },
  });

  return mapReminder(reminder);
}

export async function updateReminder(
  userId: number,
  id: string | number,
  patch: UpdateReminderParams,
): Promise<Reminder | null> {
  const reminderId = toId(id);
  if (reminderId === null) return null;

  const existing = await prisma.reminder.findFirst({
    where: { id: reminderId, userId },
    select: { id: true },
  });

  if (!existing) return null;

  let categoryId: number | undefined;

  if (patch.category) {
    const category = await prisma.reminderCategory.findUnique({
      where: { slug: patch.category },
      select: { id: true },
    });

    if (!category) return null;
    categoryId = category.id;
  }

  const reminder = await prisma.reminder.update({
    where: { id: reminderId },
    data: {
      ...(categoryId ? { categoryId } : {}),
      ...(patch.title !== undefined ? { title: patch.title } : {}),
      ...(patch.description !== undefined
        ? { description: patch.description || null }
        : {}),
      ...(patch.date !== undefined
        ? { date: dayKeyToUtcDate(patch.date) }
        : {}),
      ...(patch.time !== undefined ? { time: patch.time } : {}),
      ...(patch.period !== undefined ? { period: patch.period } : {}),
      ...(patch.done !== undefined ? { isDone: patch.done } : {}),
    },
    include: { category: { select: { slug: true } } },
  });

  return mapReminder(reminder);
}

export async function deleteReminder(
  userId: number,
  id: string | number,
): Promise<boolean> {
  const reminderId = toId(id);
  if (reminderId === null) return false;

  const result = await prisma.reminder.deleteMany({
    where: { id: reminderId, userId },
  });
  return result.count > 0;
}
