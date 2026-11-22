import type { Metadata } from "next";

import { NotificationsProvider } from "@/features/notifications/context/notifications-context";
import { DashboardSidebar } from "@/shared/layout/dashboard-sidebar";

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
    <NotificationsProvider>
      <div className="relative flex min-h-dvh w-full overflow-x-clip">
        <DashboardSidebar />

        <div className="relative flex min-w-0 flex-1 flex-col">
          <div
            aria-hidden="true"
            className="bg-primary-200/45 pointer-events-none absolute -top-24 -left-24 size-64 rounded-full blur-3xl md:size-96"
          />
          <div
            aria-hidden="true"
            className="bg-primary-100/60 pointer-events-none absolute top-40 -right-28 size-56 rounded-full blur-3xl md:size-80"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-app flex-1 flex-col">
            {children}
          </div>
        </div>
      </div>
    </NotificationsProvider>
  );
}
