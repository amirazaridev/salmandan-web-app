import type { Metadata } from "next";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";
import {
  loadReminderCategories,
  loadReminderDay,
} from "@/features/reminders/domain/load-reminders";
import { requireUser } from "@/server/auth/session";
import { dayKeyInTehran } from "@/shared/lib/date";

export const metadata: Metadata = {
  title: "برنامه من",
  description: "مشاهده و مدیریت برنامه‌های روزانه دارو، فعالیت و تغذیه",
};

export default async function RemindersPage() {
  const todayKey = dayKeyInTehran();
  const user = await requireUser();

  const [categories, day] = await Promise.all([
    loadReminderCategories(),
    loadReminderDay(user.id, todayKey),
  ]);

  return (
    <RemindersPlanner
      todayKey={todayKey}
      apiCategories={categories}
      initialItems={day.items}
    />
  );
}
