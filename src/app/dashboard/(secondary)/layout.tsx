import type { Metadata } from "next";

import { Button } from "@/shared/ui/button";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

export const metadata: Metadata = {
  title: "خانه | سامانه خودمراقبتی",
  description: "خانه سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
        <Button
          asChild
          variant="secondary"
          size="icon-lg"
          className="xs:size-11 z-40 text-primary-700 fixed mt-5 ms-5 size-10 border-white/70 bg-white/60 shadow-sm backdrop-blur-xl active:scale-95"
        >
          <Link href="/dashboard" aria-label="بازگشت به خانه">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="size-5.5"
              strokeWidth={2}
            />
          </Link>
        </Button>
      {children}
    </div>
  );
}
