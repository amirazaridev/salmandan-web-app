import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ArticleCard } from "@/features/overview/components/article-card";
import { MedicationReminderCard } from "@/features/overview/components/medication-reminder-card";
import { SymptomsTrendCard } from "@/features/overview/components/symptoms-trend-card";
import { TodaySymptomsCard } from "@/features/overview/components/today-symptoms-card";
import type { EducationPayload } from "@/features/education/lib/api";
import {
  pickSuggestedArticle,
  withRecordFlags,
  type SymptomsSummary,
} from "@/features/overview/lib/api";
import { getTodayMedications } from "@/features/reminders/lib/api";
import {
  dashboardHomeColumnClass,
  DASHBOARD_HOME_GRID_CLASS,
} from "@/shared/constants/dashboard-home";
import { ApiError, apiFetch, getToken } from "@/server/http/api-server";
import { cn } from "@/shared/lib/utils";

export const metadata: Metadata = {
  title: "خانه",
};

export default async function DashboardHomePage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  let summary: SymptomsSummary;
  let articles: EducationPayload["articles"];
  let medications: Awaited<ReturnType<typeof getTodayMedications>>;

  try {
    const [summaryResult, articlesResult, recordsResult, medicationsResult] =
      await Promise.all([
        apiFetch<SymptomsSummary>("/symptoms/summary"),
        apiFetch<EducationPayload>("/articles"),
        apiFetch<{ date: string | null }[]>("/symptoms"),
        getTodayMedications(),
      ]);

    summary = withRecordFlags(summaryResult.data, recordsResult.data);
    articles = articlesResult.data.articles;
    medications = medicationsResult;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    throw error;
  }

  const suggestedArticle = pickSuggestedArticle(articles);

  return (
    <main className={DASHBOARD_HOME_GRID_CLASS}>
      <div
        className={cn("min-w-0", dashboardHomeColumnClass.todaySymptoms)}
      >
        <TodaySymptomsCard
          recorded={summary.today.recorded}
          progress={summary.today.progress}
          safetyFlag={summary.today.safetyFlag}
        />
      </div>
      <div className={cn("min-w-0", dashboardHomeColumnClass.symptomsTrend)}>
        <SymptomsTrendCard
          weekly={summary.weekly}
          monthly={summary.monthly}
        />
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
