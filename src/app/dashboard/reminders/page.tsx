import { Suspense } from "react";
import type { Metadata } from "next";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";

export const metadata: Metadata = {
  title: "برنامه من | سامانه خودمراقبتی",
  description: "یادآوریهای روزانه دارو، فعالیت و تغذیه",
};

export default function RemindersPage() {
  return (
    <Suspense
      fallback={
        <div className="text-subtle-foreground flex min-h-dvh items-center justify-center px-4 text-sm">
          در حال بارگذاری برنامه…
        </div>
      }
    >
      <RemindersPlanner />
    </Suspense>
  );
}
