"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logout01Icon, PhoneCallIcon } from "@hugeicons/core-free-icons";

import { cn, isNavItemActive } from "@/shared/lib/utils";
import { HOME_HREF, navItems } from "@/shared/constants/nav-items";
import Logo from "../ui/logo";
import { Button } from "../ui/button";
import { logoutAction } from "@/features/auth/actions/logout";

const sidebarNavItems = [
  ...navItems.filter((item) => item.href === HOME_HREF),
  ...navItems.filter((item) => item.href !== HOME_HREF),
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.replace("/login");
    router.refresh();
  };

  return (
    <aside className="border-primary-100/70 sticky top-0 hidden h-dvh w-(--sidebar-width) shrink-0 flex-col border-l bg-white/65 px-3 py-5 backdrop-blur-xl md:flex">
      <Logo variants="sidebar" />

      <p className="text-primary-700/60 mt-7 px-3 text-xs font-semibold">
        منوی اصلی
      </p>
      <nav aria-label="منوی اصلی" className="mt-2 flex flex-col gap-1">
        {sidebarNavItems.map((item) => {
          const isActive = isNavItemActive(item.href, pathname);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "focus-visible:ring-primary-400/70 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 outline-none focus-visible:ring-2",
                isActive
                  ? "from-primary-600 to-primary-700 shadow-primary bg-linear-to-b text-white"
                  : "text-primary-800/75 hover:bg-primary-50/80 hover:text-primary-800",
              )}
            >
              <HugeiconsIcon
                icon={item.icon}
                className="size-5 shrink-0"
                strokeWidth={isActive ? 2.3 : 1.8}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-3 pt-4">
        <div className="border-danger/15 bg-danger-soft/70 rounded-3xl border p-3">
          <Link
            href="/dashboard/emergency"
            className="focus-visible:ring-danger/50 flex items-center gap-2.5 rounded-2xl outline-none focus-visible:ring-2"
          >
            <span className="bg-danger flex size-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
              <HugeiconsIcon
                icon={PhoneCallIcon}
                className="size-4.5"
                strokeWidth={2}
              />
            </span>
            <span className="min-w-0">
              <span className="text-danger block text-sm font-bold">
                تماس اضطراری
              </span>
              <span className="text-danger/75 block truncate text-xs">
                دسترسی سریع به پرستار
              </span>
            </span>
          </Link>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={handleLogout}
          className="border-primary-100/80 from-primary-50/60 text-primary-800 hover:from-primary-100/70 h-11 w-full gap-2 bg-linear-to-b to-white/50 hover:to-white/70"
        >
          <HugeiconsIcon
            icon={Logout01Icon}
            className="size-4.5"
            strokeWidth={1.9}
          />
          <span>خروج از حساب</span>
        </Button>
      </div>
    </aside>
  );
}
