"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Notification03Icon, PhoneCallIcon } from "@hugeicons/core-free-icons";

import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { dashboardUser } from "@/features/overview/data/home-data";
import { useNotifications } from "@/features/notifications/context/notifications-context";
import { usePathname } from "next/navigation";

export function HomeHeader() {
  const { unreadCount } = useNotifications();

  const pathname = usePathname();
  const withFrom = (target: string) =>
    `${target}?from=${encodeURIComponent(pathname)}`;

  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-4">
      <div className="xs:gap-3 flex min-w-0 items-center gap-2.5">
        <Avatar
          size="lg"
          className="xs:size-12 size-11 shadow-md ring-2 ring-white/70 after:hidden"
        >
          <AvatarFallback className="from-primary-400 to-primary-700 bg-linear-to-br text-lg font-bold text-white">
            {dashboardUser.fallback}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h1 className="text-foreground-strong xs:text-xl truncate text-lg font-bold">
            {dashboardUser.greeting}
          </h1>
          <p className="text-primary-700/75 xs:text-xs mt-0.5 line-clamp-2 text-[0.7rem] leading-relaxed">
            به سامانه خودمراقبتی سالمندان خوش آمدید
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <Link
          href={withFrom("/dashboard/notifications")}
          aria-label={`اعلانها، ${unreadCount} اعلان خوانده نشده`}
          className="to-primary-100/50 text-primary-700 xs:size-12 relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-linear-to-b from-white/70 shadow-sm backdrop-blur-xl transition-transform duration-300 active:scale-95"
        >
          <HugeiconsIcon
            icon={Notification03Icon}
            className="size-6"
            strokeWidth={1.8}
          />
          {unreadCount > 0 ? (
            <Badge className="bg-danger ring-background absolute -top-1 -right-1 size-5 justify-center rounded-full p-0 text-[0.68rem] font-bold text-white ring-2">
              {unreadCount}
            </Badge>
          ) : null}
        </Link>

        <Link
          href={withFrom("/dashboard/emergency")}
          aria-label="تماس اضطراری"
          className="to-primary-100/50 text-primary-700 xs:size-12 relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-linear-to-b from-white/70 shadow-sm backdrop-blur-xl transition-transform duration-300 active:scale-95"
        >
          <HugeiconsIcon
            icon={PhoneCallIcon}
            className="size-6"
            strokeWidth={1.8}
          />
        </Link>
      </div>
    </header>
  );
}
