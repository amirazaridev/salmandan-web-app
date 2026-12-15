import type { PrismaClient } from "../../src/generated/prisma/client";
import { dayKeyToUtcDate, shiftDayKey } from "../../src/shared/lib/date";
import { periodFromTime } from "../../src/shared/lib/time";

export const REMINDER_SCHEDULE_DAYS = 30;

type ReminderTemplate = {
  category: string;
  title: string;
  description: string;
  time: string;
};

const DAILY_REMINDERS: readonly ReminderTemplate[] = [
  {
    category: "pill",
    title: "قرص فشار خون",
    description: "یک قرص همراه با آب",
    time: "08:00",
  },
  {
    category: "nutrition",
    title: "نوشیدن آب",
    description: "یک لیوان آب",
    time: "10:00",
  },
  {
    category: "activity",
    title: "پیاده‌روی کوتاه",
    description: "۱۵ دقیقه پیاده‌روی آرام",
    time: "17:00",
  },
];

export type SeedReminder = {
  date: string;
  category: string;
  title: string;
  description: string;
  time: string;
  period: string;
  done: boolean;
};

export function buildReminderSchedule(
  today: string,
  days = REMINDER_SCHEDULE_DAYS,
): SeedReminder[] {
  const schedule: SeedReminder[] = [];

  for (let offset = 0; offset < days; offset += 1) {
    const date = shiftDayKey(today, offset);

    DAILY_REMINDERS.forEach((template, index) => {
      schedule.push({
        date,
        category: template.category,
        title: template.title,
        description: template.description,
        time: template.time,
        period: periodFromTime(template.time),
        done: offset === 0 && index === 0,
      });
    });
  }

  return schedule;
}

export async function replaceReminders(
  prisma: PrismaClient,
  userId: number,
  reminders: SeedReminder[],
): Promise<void> {
  const categories = await prisma.reminderCategory.findMany({
    select: { id: true, slug: true },
  });
  const categoryIdBySlug = new Map(
    categories.map((category) => [category.slug, category.id]),
  );

  await prisma.$transaction([
    prisma.reminder.deleteMany({ where: { userId } }),
    prisma.reminder.createMany({
      data: reminders.map((reminder) => {
        const categoryId = categoryIdBySlug.get(reminder.category);
        if (categoryId === undefined) {
          throw new Error(`Unknown reminder category: ${reminder.category}`);
        }

        return {
          userId,
          categoryId,
          title: reminder.title,
          description: reminder.description,
          date: dayKeyToUtcDate(reminder.date),
          time: reminder.time,
          period: reminder.period,
          isDone: reminder.done,
        };
      }),
    }),
  ]);
}
