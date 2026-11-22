import type { Metadata } from "next";

import { NotificationsView } from "@/features/notifications/components/notifications-view";

export const metadata: Metadata = {
  title: "اعلانها | سامانه خودمراقبتی",
  description: "یادآوریها و پیامهای مراقبتی روزانه",
};

export default function NotificationsPage() {
  return <NotificationsView />;
}
