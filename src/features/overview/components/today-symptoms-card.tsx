import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { CircleProgress } from "@/shared/components/ui/circle-progress";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import { ROUTES } from "@/shared/constants/routes";

type TodaySymptomsCardProps = {
  recorded: boolean;
  progress: number;
  safetyFlag: boolean;
};

function getSubtitle({
  recorded,
  safetyFlag,
}: Pick<TodaySymptomsCardProps, "recorded" | "safetyFlag">) {
  if (safetyFlag) return "لطفاً وضعیت امروز را با تیم درمان در میان بگذارید.";
  if (recorded) return "وضعیت تکمیل اطلاعات امروز";
  return "هنوز اطلاعات امروز را کامل نکرده‌اید.";
}

export function TodaySymptomsCard({
  recorded,
  progress,
  safetyFlag,
}: TodaySymptomsCardProps) {
  const title = recorded ? "علائم امروز ثبت شد" : "ثبت علائم امروز";
  const subtitle = getSubtitle({ recorded, safetyFlag });
  const actionLabel = recorded ? "ویرایش" : "ثبت";
  const actionAriaLabel = recorded ? "ویرایش علائم امروز" : "ثبت علائم امروز";

  return (
    <GlassCard glass="card" className="xs:p-4 p-3 sm:p-5">
      <div className="xs:gap-3 flex items-center gap-2 xl:flex-col-reverse">
        <Button
          asChild
          variant="secondary"
          className="xs:w-auto xs:px-3 h-9 w-9 shrink-0 gap-1.5 border-white/70 bg-white/50 px-0 text-xs shadow-xs backdrop-blur-sm lg:h-10 lg:px-4 lg:text-sm"
        >
          <Link href={ROUTES.symptoms} aria-label={actionAriaLabel}>
            <HugeiconsIcon
              icon={Edit02Icon}
              className="size-4"
              strokeWidth={2}
            />
            <span className="xs:inline hidden">{actionLabel}</span>
          </Link>
        </Button>

        <div className="min-w-0 flex-1 text-center">
          <h2 className="text-foreground-strong xs:text-base text-sm leading-snug font-bold sm:text-lg lg:text-xl">
            {title}
          </h2>
          <p
            className={cn(
              "mt-1 text-xs leading-relaxed lg:text-sm",
              safetyFlag
                ? "text-danger font-semibold"
                : "text-subtle-foreground",
            )}
          >
            {subtitle}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="bg-primary-200/70 h-10 w-px shrink-0 xl:hidden"
        />

        <CircleProgress
          value={progress}
          size={78}
          strokeWidth={7}
          className="xs:scale-[0.94] scale-[0.88] sm:scale-100"
        />
      </div>
    </GlassCard>
  );
}
