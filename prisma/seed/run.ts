import type { PrismaClient } from "../../src/generated/prisma/client";
import { readDemoCredentials } from "../../src/shared/constants/demo";
import { dayKeyInTehran } from "../../src/shared/lib/date";

import { seedArticleProgress } from "./article-progress";
import { seedArticleCatalog } from "./articles";
import { articleCategories, reminderCategories } from "./catalog";
import { seedDemoUser } from "./demo-user";
import {
  buildReminderSchedule,
  REMINDER_SCHEDULE_DAYS,
  replaceReminders,
} from "./reminders";
import {
  buildSymptomHistory,
  replaceSymptomHistory,
  SYMPTOM_HISTORY_DAYS,
} from "./symptoms";

type CategorySeed = {
  slug: string;
  label: string;
  icon: string;
  tone: string;
  sortOrder: number;
};

async function upsertReminderCategories(
  prisma: PrismaClient,
  categories: readonly CategorySeed[],
): Promise<void> {
  for (const category of categories) {
    await prisma.reminderCategory.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }
}

async function upsertArticleCategories(
  prisma: PrismaClient,
  categories: readonly CategorySeed[],
): Promise<void> {
  for (const category of categories) {
    await prisma.articleCategory.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }
}

export async function runSeed(prisma: PrismaClient): Promise<void> {
  const today = dayKeyInTehran();
  const demo = readDemoCredentials();

  await upsertReminderCategories(prisma, reminderCategories);
  await upsertArticleCategories(prisma, articleCategories);

  const articleCount = await seedArticleCatalog(prisma);
  const userId = await seedDemoUser(prisma);

  const symptoms = buildSymptomHistory(today);
  await replaceSymptomHistory(prisma, userId, symptoms);

  const reminders = buildReminderSchedule(today);
  await replaceReminders(prisma, userId, reminders);

  const progressCount = await seedArticleProgress(prisma, userId);

  console.log(`Demo user ready: ${demo.nationalCode} / ${demo.password}`);
  console.log(
    `Seeded ${reminderCategories.length} reminder categories, ${articleCategories.length} article categories, ${articleCount} articles, ` +
      `${symptoms.length} symptom records (last ${SYMPTOM_HISTORY_DAYS} days), ` +
      `${reminders.length} reminders (next ${REMINDER_SCHEDULE_DAYS} days) and ${progressCount} article progress rows.`,
  );
}
