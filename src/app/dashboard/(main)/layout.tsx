
import { getCurrentUserName } from "@/server/auth/session";
import { BottomNav } from "@/shared/components/layout/bottom-nav";
import { DashboardHeader } from "@/shared/components/layout/dashboard-header";
import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/constants/routes";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userName = await getCurrentUserName();
  if (userName === null) return redirect(ROUTES.login);

  return (
    <div className="relative z-10 flex flex-1 flex-col pb-28 md:pb-8">
      <DashboardHeader userName={userName} />

      {children}
      <BottomNav />
    </div>
  );
}
