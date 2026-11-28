import { BottomNav } from "@/shared/layout/bottom-nav";
import { DashboardHeader } from "@/shared/layout/dashboard-header";
import { getCurrentUserName } from "@/shared/lib/current-user";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userName = await getCurrentUserName();
  if (userName === null) return redirect("/login");

  return (
    <div className="relative z-10 flex flex-1 flex-col pb-28 md:pb-8">
      <DashboardHeader userName={userName} />

      {children}
      <BottomNav />
    </div>
  );
}
