import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";
import { getTodayMedications } from "@/features/reminders/lib/api";
import { RemindersSkeleton } from "@/shared/skeletons/reminders-skeleton";
import { dayKeyInTehran } from "@/shared/lib/date";
import { ApiError, getToken } from "@/shared/lib/api-server";

export const metadata: Metadata = {
  title: "برنامه من",
  description: "یادآوریهای روزانه دارو، فعالیت و تغذیه",
};

async function RemindersContent() {
  if (!(await getToken())) {
    redirect("/login");
  }

  let initial: Awaited<ReturnType<typeof getTodayMedications>> | null = null;

  try {
    initial = await getTodayMedications();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
  }

  return <RemindersPlanner initial={initial} todayKey={dayKeyInTehran()} />;
}

export default function RemindersPage() {
  return (
    <Suspense fallback={<RemindersSkeleton />}>
      <RemindersContent />
    </Suspense>
  );
}
