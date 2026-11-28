import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";
import { dayKeyInTehran } from "@/shared/lib/date";
import { ApiError, getToken } from "@/server/http/api-server";
import {
  getReminderCategories,
  getReminderDay,
} from "@/features/reminders/lib/api";

export const metadata: Metadata = {
  title: "برنامه من",
  description: "مشاهده و مدیریت برنامه‌های روزانه دارو، فعالیت و تغذیه",
};

export default async function RemindersPage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  const todayKey = dayKeyInTehran();

  let categories;
  let day;
  try {
    [categories, day] = await Promise.all([
      getReminderCategories(),
      getReminderDay(todayKey),
    ]);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/api/auth/clear-session");
    }
    throw error;
  }

  return (
    <RemindersPlanner
      todayKey={todayKey}
      apiCategories={categories}
      initialItems={day.items}
    />
  );
}
