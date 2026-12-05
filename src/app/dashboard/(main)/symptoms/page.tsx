import type { Metadata } from "next";

import { SymptomsFlow } from "@/features/symptoms/components/symptoms-flow";
import { loadTodaySymptoms } from "@/features/symptoms/domain/load-symptoms";

export const metadata: Metadata = {
  title: "حال امروز",
  description: "ثبت وضعیت و علائم روزانه به‌صورت ساده و گام‌به‌گام",
};

export default async function SymptomsPage() {
  const today = await loadTodaySymptoms();

  return (
    <SymptomsFlow
      initialAnswers={today.answers}
      alreadyRecorded={Boolean(today.record)}
    />
  );
}
