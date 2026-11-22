import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import { CircleProgress } from "@/shared/ui/circle-progress";
import { GlassCard } from "@/shared/ui/glass-card";
import { todaySymptoms } from "@/features/overview/data/home-data";

export function TodaySymptomsCard() {
  return (
    <GlassCard glass="card" className="xs:p-4 p-3 sm:p-5">
      <div className="xs:gap-3 flex items-center gap-2 xl:flex-col-reverse">
        <Button
          type="button"
          variant="secondary"
          aria-label="ویرایش علائم امروز"
          className="xs:w-auto xs:px-3 h-9 w-9 shrink-0 gap-1.5 border-white/70 bg-white/50 px-0 text-xs shadow-xs backdrop-blur-sm lg:h-10 lg:px-4 lg:text-sm"
        >
          <HugeiconsIcon icon={Edit02Icon} className="size-4" strokeWidth={2} />
          <span className="xs:inline hidden">ویرایش</span>
        </Button>

        <div className="min-w-0 flex-1 text-center">
          <h2 className="text-foreground-strong xs:text-base text-sm leading-snug font-bold sm:text-lg lg:text-xl">
            {todaySymptoms.title}
          </h2>
          <p className="text-subtle-foreground mt-1 text-xs leading-relaxed sm:text-xs lg:text-sm">
            {todaySymptoms.subtitle}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="bg-primary-200/70 h-10 w-px shrink-0 xl:hidden"
        />

        <CircleProgress
          value={todaySymptoms.progress}
          size={78}
          strokeWidth={7}
          className="xs:scale-[0.94] scale-[0.88] sm:scale-100"
        />
      </div>
    </GlassCard>
  );
}
