import type { Metadata } from "next";

import { BottomNav } from "@/shared/layout/bottom-nav";
import { DashboardHeader } from "@/shared/layout/dashboard-header";
import { getCurrentUserName } from "@/shared/lib/current-user";

export const metadata: Metadata = {
  title: "خانه | سامانه خودمراقبتی",
  description: "خانه سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userName = await getCurrentUserName();

  return (
    <div className="relative z-10 flex flex-1 flex-col pb-28 md:pb-8">
      <DashboardHeader userName={userName} />

      {children}
      <BottomNav />
    </div>
  );
}
