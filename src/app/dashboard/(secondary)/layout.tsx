import { DashboardHeader } from "@/shared/components/layout/dashboard-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-10 flex flex-1 flex-col pb-8">
      <DashboardHeader showBack />

      {children}
    </div>
  );
}
