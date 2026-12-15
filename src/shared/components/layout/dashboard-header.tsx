"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { PhoneCallIcon } from "@hugeicons/core-free-icons";

import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { BackButton } from "@/shared/components/ui/back-button";
import { ROUTES } from "@/shared/constants/routes";

export function DashboardHeader({
  showBack = false,
  userName = null,
}: {
  showBack?: boolean;
  userName?: string | null;
}) {
  const greeting = userName ? `${userName} عزیز` : "کاربر عزیز";
  const fallback = userName?.trim().charAt(0) || "ک";

  const pathname = usePathname();
  const withFrom = (target: string) =>
    `${target}?from=${encodeURIComponent(pathname)}`;

  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-4 md:px-6 md:pt-6 lg:px-8">
      {showBack ? (
        <>
          <BackButton />
          <span aria-hidden="true" className="xs:size-11 size-10 shrink-0" />
        </>
      ) : (
        <div className="xs:gap-3 flex min-w-0 items-center gap-2.5">
          <Avatar
            size="lg"
            className="xs:size-12 size-11 shrink-0 shadow-md ring-2 ring-white/70 after:hidden"
          >
            <AvatarFallback className="from-primary-400 to-primary-700 bg-linear-to-br text-lg font-bold text-white">
              {fallback}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="text-foreground-strong xs:text-xl truncate text-lg font-bold md:text-2xl">
              {greeting}
            </h1>
            <p className="text-primary-700/75 xs:text-xs mt-0.5 line-clamp-2 max-w-45 text-xs leading-relaxed md:max-w-full md:text-sm">
              به سامانه خودمراقبتی سالمندان خوش آمدید
            </p>
          </div>
        </div>
      )}

      <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
        <Link
          href={withFrom(ROUTES.emergency)}
          aria-label="تماس اضطراری"
          className="to-primary-100/50 text-primary-700 xs:size-12 relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-linear-to-b from-white/70 shadow-sm backdrop-blur-xl transition-transform duration-300 active:scale-95 md:hidden"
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
