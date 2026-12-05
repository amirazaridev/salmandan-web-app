import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, TrophyIcon } from "@hugeicons/core-free-icons";

import { CircleProgress } from "@/shared/components/ui/circle-progress";
import { GlassCard } from "@/shared/components/ui/glass-card";
import type { ReadingSummary } from "@/features/education/domain/types";

const READING_TITLE = "پیشرفت مطالعه شما";

export function ReadingProgressCard({ summary }: { summary: ReadingSummary }) {
  return (
    <GlassCard glass="card" className="xs:p-4 p-3 lg:p-5">
      <div className="xs:flex-row xs:items-center xs:gap-2 flex flex-col-reverse gap-3">
        <div className="xs:border-e xs:border-primary-200/70 border-primary-200/70 xs:shrink-0 xs:flex-col xs:items-start xs:gap-1 xs:border-t-0 xs:pe-2 xs:pt-0 flex items-center justify-center gap-2 border-t pt-2.5">
          <HugeiconsIcon
            icon={Clock01Icon}
            className="text-primary-600 size-4.5 shrink-0"
            strokeWidth={1.8}
          />
          <div className="xs:text-start text-center">
            <p className="text-subtle-foreground text-xs">زمان مطالعه کل</p>
            <p className="text-foreground-strong text-xs font-bold whitespace-nowrap sm:text-sm">
              {summary.totalTime}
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
              <h2 className="text-foreground-strong text-sm font-bold text-balance">
                {READING_TITLE}
              </h2>
            </div>
            <p className="text-subtle-foreground mt-1 text-xs">
              {summary.readCount} از {summary.totalCount} مقاله مطالعه شده
            </p>
          </div>

          <CircleProgress
            value={summary.percent}
            size={72}
            strokeWidth={7}
            showCheck={false}
            label={`${summary.percent} درصد پیشرفت مطالعه`}
          />
        </div>
      </div>
    </GlassCard>
  );
}
