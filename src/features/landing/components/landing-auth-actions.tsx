import type { ComponentProps } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import { ROUTES } from "@/shared/constants/routes";

type ActionsProps = { className?: string };

function GetStartedButton({
  size,
  className,
}: Pick<ComponentProps<typeof Button>, "size" | "className">) {
  return (
    <Button asChild variant="primary" size={size} className={className}>
      <Link href={ROUTES.signup}>
        شروع کنید
        <HugeiconsIcon
          className="size-5.5"
          icon={ArrowLeft01Icon}
          strokeWidth={2.5}
        />
      </Link>
    </Button>
  );
}

/** دو دکمه‌ی کنار هم: «شروع کنید» و «ورود». */
export function DesktopAuthActions({ className }: ActionsProps) {
  return (
    <div className={cn("flex items-center gap-3 lg:gap-4", className)}>
      <GetStartedButton size="xl" className="px-8" />
      <Button asChild variant="secondary" size="xl" className="px-8">
        <Link href={ROUTES.login}>ورود</Link>
      </Button>
    </div>
  );
}

/** دکمه‌ی تمام‌عرض «شروع کنید» و لینک متنی «ورود». */
export function MobileAuthActions({ className }: ActionsProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <GetStartedButton size="full" />
      <p className="text-subtle-foreground text-sm">
        قبلاً ثبت‌نام کرده‌اید؟{" "}
        <Link
          href={ROUTES.login}
          className="text-primary-600 font-bold hover:underline"
        >
          ورود
        </Link>
      </p>
    </div>
  );
}
