import type { Metadata } from "next";

import { EducationBrowser } from "@/features/education/components/education-browser";
import { StudyTip } from "@/features/education/components/study-tip";
import { HomeHeader } from "@/features/overview/components/home-header";

export const metadata: Metadata = {
  title: "آموزش‌ها | سامانه خودمراقبتی",
  description: "مقالات آموزشی خودمراقبتی برای بیماران سالمند",
};

export default function EducationPage() {
  return (
    <main className="flex flex-col gap-4 px-4 pt-7 pb-4 sm:gap-5">
      <HomeHeader />
      <EducationBrowser />
      <StudyTip />
    </main>
  );
}
