import type { Metadata } from "next";
import { UserCircleIcon } from "@hugeicons/core-free-icons";

import { ComingSoon } from "@/features/overview/components/coming-soon";

export const metadata: Metadata = {
  title: "پروفایل | سامانه خودمراقبتی",
};

export default function ProfilePage() {
  return (
    <ComingSoon
      title="پروفایل"
      description="اطلاعات شخصی و تنظیمات حساب کاربری"
      icon={UserCircleIcon}
    />
  );
}
