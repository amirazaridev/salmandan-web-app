import { HugeiconsIcon } from "@hugeicons/react";
import { CalendarCheckIcon } from "@hugeicons/core-free-icons";

import {
  SkeletonBlock,
  SkeletonCircle,
} from "@/shared/components/skeletons/skeleton-primitives";
import { CircleProgress } from "@/shared/components/ui/circle-progress";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { REMINDER_COPY } from "@/shared/constants/messages";

type ProgressCardProps = {
  done: number;
  total: number;
  title: string;
  loading?: boolean;
};

export function ProgressCard({
  done,
  total,
  title,
  loading = false,
}: ProgressCardProps) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <GlassCard
      glass="card"
      className="px-4 py-4 sm:px-5"
      aria-busy={loading || undefined}
    >
      <div className="flex items-center gap-3">
        {loading ? (
          <SkeletonCircle className="size-[72px]" />
        ) : (
          <CircleProgress value={percent} size={72} strokeWidth={7} />
        )}

        <span
          aria-hidden="true"
          className="bg-primary-200/70 h-12 w-px shrink-0"
        />

        <div className="min-w-0 flex-1 text-center">
          <h3 className="text-foreground-strong text-sm font-bold sm:text-base">
            {title}
          </h3>

          {loading ? (
            <SkeletonBlock className="mx-auto mt-2 h-3 w-28 rounded-md" />
          ) : (
            <p className="text-subtle-foreground mt-1 text-xs sm:text-sm">
              {REMINDER_COPY.progressSummary(done, total)}
            </p>
          )}
        </div>

        <span className="bg-primary-100/70 text-primary-600 flex size-10 shrink-0 items-center justify-center rounded-full">
          <HugeiconsIcon
            icon={CalendarCheckIcon}
            className="size-5"
            strokeWidth={1.8}
          />
        </span>
      </div>
    </GlassCard>
  );
}
