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
import { ApiError, apiFetch, getToken } from "@/shared/lib/api-server";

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
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 xl:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
      <div className="min-w-0 xl:col-span-3">
        <TodaySymptomsCard
          recorded={summary.today.recorded}
          progress={summary.today.progress}
          safetyFlag={summary.today.safetyFlag}
        />
      </div>
      <div className="min-w-0 xl:col-span-9">
        <SymptomsTrendCard
          weekly={summary.weekly}
          monthly={summary.monthly}
        />
      </div>
      <div className="min-w-0 xl:col-span-6">
        <MedicationReminderCard today={medications} />
      </div>
      {suggestedArticle ? (
        <div className="min-w-0 xl:col-span-6">
          <ArticleCard article={suggestedArticle} />
        </div>
      ) : null}
    </main>
  );
}
