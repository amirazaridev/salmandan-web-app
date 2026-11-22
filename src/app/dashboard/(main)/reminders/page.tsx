import { Suspense } from "react";
import type { Metadata } from "next";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";
import { RemindersSkeleton } from "@/shared/skeletons/reminders-skeleton";

export const metadata: Metadata = {
  title: "برنامه من | سامانه خودمراقبتی",
  description: "یادآوریهای روزانه دارو، فعالیت و تغذیه",
};

export default function RemindersPage() {
  return (
    <Suspense fallback={<RemindersSkeleton />}>
      <RemindersPlanner />
    </Suspense>
  );
}
