import { ArticleCard } from "@/features/overview/components/article-card";
import { MedicationReminderCard } from "@/features/overview/components/medication-reminder-card";
import { SymptomsTrendCard } from "@/features/overview/components/symptoms-trend-card";
import { TodaySymptomsCard } from "@/features/overview/components/today-symptoms-card";

export default function DashboardHomePage() {
  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 xl:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
      <div className="min-w-0 xl:col-span-3">
        <TodaySymptomsCard />
      </div>
      <div className="min-w-0 xl:col-span-9">
        <SymptomsTrendCard />
      </div>
      <div className="min-w-0 xl:col-span-6">
        <MedicationReminderCard />
      </div>
      <div className="min-w-0 xl:col-span-6">
        <ArticleCard />
      </div>
    </main>
  );
}
