import type { Metadata } from "next";

import { EducationBrowser } from "@/features/education/components/education-browser";
import { StudyTip } from "@/features/education/components/study-tip";
import { loadEducation } from "@/features/education/domain/load-education";

export const metadata: Metadata = {
  title: "آموزش‌ها",
  description: "مقالات آموزشی خودمراقبتی برای بیماران سالمند",
};

export default async function EducationPage() {
  const payload = await loadEducation();

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8">
      <EducationBrowser
        articles={payload.articles}
        categories={payload.categories}
        summary={payload.readingSummary}
      />
      <StudyTip />
    </main>
  );
}
