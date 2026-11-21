import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, TrophyIcon } from "@hugeicons/core-free-icons";

import { CircleProgress } from "@/shared/ui/circle-progress";
import { GlassCard } from "@/shared/ui/glass-card";
import { readingSummary } from "@/features/education/data/education-data";

export function ReadingProgressCard() {
  return (
    <GlassCard glass="card" className="xs:p-4 p-3">
      <div className="xs:flex-row xs:items-center xs:gap-2 flex flex-col-reverse gap-3">
        <div className="xs:border-e xs:border-primary-200/70 border-primary-200/70 xs:shrink-0 xs:flex-col xs:items-start xs:gap-1 xs:border-t-0 xs:pe-2 xs:pt-0 flex items-center justify-center gap-2 border-t pt-2.5">
          <HugeiconsIcon
            icon={Clock01Icon}
            className="text-primary-600 size-4.5 shrink-0"
            strokeWidth={1.8}
          />
          <div className="xs:text-start text-center">
            <p className="text-subtle-foreground text-[0.6rem]">
              زمان مطالعه کل
            </p>
            <p className="text-foreground-strong xs:text-[0.7rem] text-[0.66rem] font-bold whitespace-nowrap">
              {readingSummary.totalTime}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="min-w-0 flex-1 text-center">
            <div className="flex items-center justify-center gap-1.5">
              <HugeiconsIcon
                icon={TrophyIcon}
                className="text-warning size-5 shrink-0"
                strokeWidth={1.8}
              />
              <h2 className="text-foreground-strong xs:text-[0.82rem] text-[0.8rem] font-bold text-balance">
                {readingSummary.title}
              </h2>
            </div>
            <p className="text-subtle-foreground xs:text-[0.7rem] mt-1 text-[0.65rem]">
              {readingSummary.readCount} از{" "}
              {readingSummary.totalCount} مقاله مطالعه شده
            </p>
          </div>

          <CircleProgress
            value={readingSummary.percent}
            size={72}
            strokeWidth={7}
            showCheck={false}
          />
        </div>
      </div>
    </GlassCard>
  );
}
