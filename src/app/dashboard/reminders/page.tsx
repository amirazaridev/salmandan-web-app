import type { Metadata } from "next";
import { Notification03Icon } from "@hugeicons/core-free-icons";

import { ComingSoon } from "@/features/overview/components/coming-soon";

export const metadata: Metadata = {
  title: "یادآوری‌ها | سامانه خودمراقبتی",
};

export default function RemindersPage() {
  return (
    <ComingSoon
      title="یادآوری‌ها"
      description="زمان‌بندی مصرف داروها و یادآوری‌های درمانی"
      icon={Notification03Icon}
    />
  );
}
