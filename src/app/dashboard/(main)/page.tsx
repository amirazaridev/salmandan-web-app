import type { Metadata } from "next";

import { loadEducation } from "@/features/education/domain/load-education";
import {
  DashboardHomeLayout,
  DashboardHomeSlot,
} from "@/features/overview/components/dashboard-home-layout";
import { MedicationReminderCard } from "@/features/overview/components/medication-reminder-card/medication-reminder-card";
import { SuggestedArticleCard } from "@/features/overview/components/suggested-article-card";
import { SymptomsTrendCard } from "@/features/overview/components/symptoms-trend-card";
import { TodaySymptomsCard } from "@/features/overview/components/today-symptoms-card";
import { pickSuggestedArticle } from "@/features/overview/domain/suggested-article";
import { loadTodayMedications } from "@/features/reminders/domain/load-reminders";
import { loadSymptomsSummary } from "@/features/symptoms/domain/load-symptoms";

export const metadata: Metadata = {
  title: "خانه",
};

export default async function DashboardHomePage() {
  const [summary, education, medications] = await Promise.all([
    loadSymptomsSummary(),
    loadEducation(),
    loadTodayMedications(),
  ]);

  const suggestedArticle = pickSuggestedArticle(education.articles);

  return (
    <DashboardHomeLayout>
      <DashboardHomeSlot area="todaySymptoms">
        <TodaySymptomsCard
          recorded={summary.today.recorded}
          progress={summary.today.progress}
          safetyFlag={summary.today.safetyFlag}
        />
      </DashboardHomeSlot>

      <DashboardHomeSlot area="symptomsTrend">
        <SymptomsTrendCard weekly={summary.weekly} monthly={summary.monthly} />
      </DashboardHomeSlot>

      <DashboardHomeSlot area="medications">
        <MedicationReminderCard today={medications} />
      </DashboardHomeSlot>

      {suggestedArticle ? (
        <DashboardHomeSlot area="suggestedArticle">
          <SuggestedArticleCard article={suggestedArticle} />
        </DashboardHomeSlot>
      ) : null}
    </DashboardHomeLayout>
  );
}
