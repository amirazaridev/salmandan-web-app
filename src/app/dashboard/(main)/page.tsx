import type { Metadata } from "next";

import { ArticleCard } from "@/features/overview/components/article-card";
import { MedicationReminderCard } from "@/features/overview/components/medication-reminder-card";
import { SymptomsTrendCard } from "@/features/overview/components/symptoms-trend-card";
import { TodaySymptomsCard } from "@/features/overview/components/today-symptoms-card";
import { loadEducation } from "@/features/education/domain/load-education";
import { pickSuggestedArticle } from "@/features/overview/domain/suggested-article";
import { loadTodayMedications } from "@/features/reminders/domain/load-reminders";
import { loadSymptomsSummary } from "@/features/symptoms/domain/load-symptoms";
import {
  dashboardHomeColumnClass,
  DASHBOARD_HOME_GRID_CLASS,
} from "@/shared/constants/dashboard-home";
import { cn } from "@/shared/lib/utils";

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
    <main className={DASHBOARD_HOME_GRID_CLASS}>
      <div className={cn("min-w-0", dashboardHomeColumnClass.todaySymptoms)}>
        <TodaySymptomsCard
          recorded={summary.today.recorded}
          progress={summary.today.progress}
          safetyFlag={summary.today.safetyFlag}
        />
      </div>
      <div className={cn("min-w-0", dashboardHomeColumnClass.symptomsTrend)}>
        <SymptomsTrendCard weekly={summary.weekly} monthly={summary.monthly} />
      </div>
      <div className={cn("min-w-0", dashboardHomeColumnClass.medications)}>
        <MedicationReminderCard today={medications} />
      </div>
      {suggestedArticle ? (
        <div className={cn("min-w-0", dashboardHomeColumnClass.article)}>
          <ArticleCard article={suggestedArticle} />
        </div>
      ) : null}
    </main>
  );
}
