"use client";

import { Button } from "@/shared/ui/button";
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
      : "/dashboard";

  return (
    <Button
      asChild
      variant="secondary"
      size="icon-lg"
      className="xs:size-11 text-primary-700 fixed z-40 ms-5 mt-5 size-10 border-white/70 bg-white/60 shadow-sm backdrop-blur-xl active:scale-95"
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
