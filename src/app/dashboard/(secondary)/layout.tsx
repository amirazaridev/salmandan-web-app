import type { Metadata } from "next";

import { BackButton } from "@/shared/ui/back-button";

export const metadata: Metadata = {
  title: "خانه | سامانه خودمراقبتی",
  description: "خانه سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <BackButton />
      {children}
    </div>
  );
}
