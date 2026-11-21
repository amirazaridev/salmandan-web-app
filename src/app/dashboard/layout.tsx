import type { Metadata } from "next";

import { BottomNav } from "@/shared/ui/bottom-nav";
import { NotificationsProvider } from "@/features/notifications/context/notifications-context";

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
      <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col overflow-x-clip">
        <div
          aria-hidden="true"
          className="bg-primary-200/45 pointer-events-none absolute -top-24 -right-24 size-64 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="bg-primary-100/60 pointer-events-none absolute top-40 -left-28 size-56 rounded-full blur-3xl"
        />

        <div className="relative z-10 flex-1 pb-28">{children}</div>

        <BottomNav />
      </div>
    </NotificationsProvider>
  );
}
