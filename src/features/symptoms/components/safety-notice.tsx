import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export function SafetyNotice() {
  return (
    <div className="rounded-card border-danger/30 bg-danger-soft/85 border p-4">
      <div className="flex items-start gap-3">
        <span className="bg-danger/10 text-danger flex size-9 shrink-0 items-center justify-center rounded-full">
          <HugeiconsIcon
            icon={Alert01Icon}
            className="size-5"
            strokeWidth={2}
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-danger text-sm font-bold">
            بهتر است همین حالا کمک بگیرید
          </p>
          <p className="text-foreground-strong/80 mt-1 text-xs leading-relaxed">
            پاسخ شما نشان میدهد ممکن است نیاز به تماس فوری با پرستار یا اورژانس
            باشد.
          </p>
          <Button
            asChild
            variant="emergency"
            size="sm"
            className="mt-3 h-9 w-full text-xs"
          >
            <Link href={ROUTES.emergency}>دریافت کمک فوری</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
