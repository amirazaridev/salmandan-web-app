import type { Metadata } from "next";

import { BottomNav } from "@/shared/layout/bottom-nav";
import { HomeHeader } from "@/shared/layout/home-header";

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
    <div className="relative z-10 flex-1 pb-28">
      <HomeHeader />

      {children}
      <BottomNav />
    </div>
  );
}
