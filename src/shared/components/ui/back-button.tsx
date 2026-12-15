"use client";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

export function BackButton() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from");

  const safeHref =
    from && from.startsWith("/") && !from.startsWith("//")
      ? from
      : ROUTES.home;

  return (
    <Button
      asChild
      variant="secondary"
      size="icon-lg"
      className="text-primary-700 xs:size-11 fixed top-4 right-4 z-60 size-10 shrink-0 border-white/70 bg-white/60 shadow-xs backdrop-blur-xl active:scale-95 md:top-6 md:right-[calc(var(--sidebar-width)+1.5rem)] lg:top-8 lg:right-[calc(var(--sidebar-width)+2rem)]"
    >
      <Link href={safeHref} aria-label="بازگشت">
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          className="size-5.5"
          strokeWidth={2}
        />
      </Link>
    </Button>
  );
}
