import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/server/db/prisma";
import type { ReminderSeriesItem } from "@/features/reminders/domain/types";
import type { CategorySummary } from "@/shared/types/category";
import type { Reminder } from "@/shared/types/reminder";
import { dayKeyToUtcDate } from "@/shared/lib/date";
import { periodFromTime } from "@/shared/lib/time";
import { toNumericId } from "@/shared/lib/validation";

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

export type ReminderMutation =
  | { ok: true; reminder: Reminder }
  | { ok: false; reason: "notFound" | "invalidCategory" };

export type ReminderSeriesMutation =
  | { ok: true; items: ReminderSeriesItem[] }
  | { ok: false; reason: "invalidCategory" };

type ReminderWithCategory = Prisma.ReminderGetPayload<{
  include: { category: { select: { slug: true } } };
}>;

const CATEGORY_INCLUDE = {
  category: { select: { slug: true } },
} satisfies Prisma.ReminderInclude;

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

async function resolveCategoryId(slug: string): Promise<number | null> {
  const category = await prisma.reminderCategory.findUnique({
    where: { slug },
    select: { id: true },
  });

  return category?.id ?? null;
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
    include: CATEGORY_INCLUDE,
  });

  return reminders.map(mapReminder);
}

export async function createReminderSeries(
  userId: number,
  input: CreateReminderParams,
  dates: string[],
): Promise<ReminderSeriesMutation> {
  const categoryId = await resolveCategoryId(input.category);
  if (categoryId === null) return { ok: false, reason: "invalidCategory" };

  const created = await prisma.$transaction(
    dates.map((date) =>
      prisma.reminder.create({
        data: {
          userId,
          categoryId,
          title: input.title,
          description: input.description || null,
          date: dayKeyToUtcDate(date),
          time: input.time,
          period: input.period,
          isDone: false,
        },
        include: CATEGORY_INCLUDE,
      }),
    ),
  );

  return {
    ok: true,
    items: created.map((reminder, index) => ({
      date: dates[index],
      reminder: mapReminder(reminder),
    })),
  };
}

export async function updateReminder(
  userId: number,
  id: string | number,
  patch: UpdateReminderParams,
): Promise<ReminderMutation> {
  const reminderId = toNumericId(id);
  if (reminderId === null) return { ok: false, reason: "notFound" };

  let categoryId: number | undefined;

  if (patch.category !== undefined) {
    const resolved = await resolveCategoryId(patch.category);
    if (resolved === null) return { ok: false, reason: "invalidCategory" };

    categoryId = resolved;
  }

  const { count } = await prisma.reminder.updateMany({
    where: { id: reminderId, userId },
    data: {
      ...(categoryId !== undefined ? { categoryId } : {}),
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
  });

  if (count === 0) return { ok: false, reason: "notFound" };

  const reminder = await prisma.reminder.findUnique({
    where: { id: reminderId },
    include: CATEGORY_INCLUDE,
  });

  if (!reminder) return { ok: false, reason: "notFound" };

  return { ok: true, reminder: mapReminder(reminder) };
}

export async function deleteReminder(
  userId: number,
  id: string | number,
): Promise<boolean> {
  const reminderId = toNumericId(id);
  if (reminderId === null) return false;

  const result = await prisma.reminder.deleteMany({
    where: { id: reminderId, userId },
  });

  return result.count > 0;
}
