import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { RemindersPlanner } from "@/features/reminders/components/reminders-planner";
import { dayKeyInTehran } from "@/shared/lib/date";
import { getToken } from "@/shared/lib/api-server";

export const metadata: Metadata = {
  title: "برنامه من",
  description: "مشاهده و مدیریت برنامه‌های روزانه دارو، فعالیت و تغذیه",
};

export default async function RemindersPage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  return <RemindersPlanner todayKey={dayKeyInTehran()} />;
}
