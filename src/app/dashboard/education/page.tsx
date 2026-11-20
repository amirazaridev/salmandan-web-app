import type { Metadata } from "next";
import { BookOpen01Icon } from "@hugeicons/core-free-icons";

import { ComingSoon } from "@/features/overview/components/coming-soon";

export const metadata: Metadata = {
  title: "آموزش‌ها | سامانه خودمراقبتی",
};

export default function EducationPage() {
  return (
    <ComingSoon
      title="آموزش‌ها"
      description="مقالات و راهنماهای خودمراقبتی"
      icon={BookOpen01Icon}
    />
  );
}
