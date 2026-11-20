import { ArticleCard } from "@/features/overview/components/article-card";
import { HomeHeader } from "@/features/overview/components/home-header";
import { MedicationReminderCard } from "@/features/overview/components/medication-reminder-card";
import { SymptomsTrendCard } from "@/features/overview/components/symptoms-trend-card";
import { TodaySymptomsCard } from "@/features/overview/components/today-symptoms-card";

export default function DashboardHomePage() {
  return (
    <main className="flex flex-col gap-4 px-4 pt-7 pb-4 sm:gap-5">
      <HomeHeader />
      <TodaySymptomsCard />
      <SymptomsTrendCard />
      <MedicationReminderCard />
      <ArticleCard />
    </main>
  );
}
