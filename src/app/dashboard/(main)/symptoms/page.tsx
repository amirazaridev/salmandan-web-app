import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SymptomsFlow } from "@/features/symptoms/components/symptoms-flow";
import { getTodaySymptoms } from "@/features/symptoms/lib/api";
import { ApiError, getToken } from "@/shared/lib/api-server";

export const metadata: Metadata = {
  title: "حال امروز | سامانه خودمراقبتی",
  description: "ثبت وضعیت و علائم روزانه به‌صورت ساده و گام‌به‌گام",
};

export default async function SymptomsPage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  // Prefilling is a convenience: if the API is unavailable the user must still
  // be able to record today's symptoms from a blank form.
  const today = await getTodaySymptoms().catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    return null;
  });

  return (
    <SymptomsFlow
      initialAnswers={today?.answers ?? {}}
      alreadyRecorded={Boolean(today?.record)}
    />
  );
}
