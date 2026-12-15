import { getCurrentUser } from "@/server/auth/session";
import { DashboardSidebar } from "@/shared/components/layout/dashboard-sidebar";
import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/constants/routes";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) return redirect(ROUTES.login);

  return (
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

        <div className="max-w-app relative z-10 mx-auto flex w-full flex-1 flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}
