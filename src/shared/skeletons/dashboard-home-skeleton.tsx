import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/skeletons/skeleton-primitives";
import {
  dashboardHomeColumnClass,
  DASHBOARD_HOME_GRID_CLASS,
} from "@/shared/constants/dashboard-home";
import { cn } from "@/shared/lib/utils";

const medicationRows = Array.from({ length: 3 }, (_, index) => index);
const legendItems = Array.from({ length: 3 }, (_, index) => index);

export function DashboardHomeSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری خانه…"
      className={DASHBOARD_HOME_GRID_CLASS}
    >
      <div
        className={cn("min-w-0", dashboardHomeColumnClass.todaySymptoms)}
      >
        <SkeletonCard>
          <div className="xs:gap-3 flex items-center gap-2">
            <SkeletonPill className="xs:w-20 h-9 w-9 shrink-0" />

            <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <SkeletonBlock className="xs:h-5 h-4 w-36 max-w-full rounded-lg" />
              <SkeletonBlock className="h-3 w-52 max-w-full rounded-md" />
            </div>

            <span className="bg-primary-200/50 h-10 w-px shrink-0" />

            <SkeletonCircle className="xs:scale-[0.94] size-[78px] shrink-0 scale-[0.88] sm:scale-100" />
          </div>
        </SkeletonCard>
      </div>

      <div className={cn("min-w-0", dashboardHomeColumnClass.symptomsTrend)}>
        <SkeletonCard>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <SkeletonBlock className="size-5 rounded-md" />
              <SkeletonBlock className="xs:h-5 h-4 w-32 rounded-lg" />
            </div>
            <SkeletonPill className="xs:w-32 h-8 w-28" />
          </div>

          <div className="mt-4 flex items-center justify-center gap-5">
            {legendItems.map((index) => (
              <div key={index} className="flex items-center gap-1.5">
                <SkeletonCircle className="size-2.5" />
                <SkeletonBlock className="h-3 w-10 rounded-md" />
              </div>
            ))}
          </div>

          <div className="relative mt-3 h-52 w-full overflow-hidden rounded-2xl sm:h-56 lg:h-72">
            <SkeletonBlock className="absolute inset-0 rounded-2xl" />
            <div className="absolute inset-4 flex flex-col justify-between">
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index} className="h-px w-full bg-white/55" />
              ))}
            </div>
          </div>
        </SkeletonCard>
      </div>

      <div className={cn("min-w-0", dashboardHomeColumnClass.medications)}>
        <SkeletonCard>
          <div className="xs:flex-row xs:items-center flex flex-col gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <SkeletonCircle className="size-8 shrink-0" />
                <SkeletonBlock className="xs:h-5 h-4 w-28 rounded-lg" />
              </div>

              <div className="divide-primary-200/40 border-primary-200/40 mt-3 flex flex-col divide-y border-t">
                {medicationRows.map((index) => (
                  <div key={index} className="flex items-center gap-2 py-2.5">
                    <SkeletonBlock className="size-4.5 shrink-0 rounded-md" />
                    <SkeletonBlock className="h-3 flex-1 rounded-md" />
                    <span className="bg-primary-200/50 h-4 w-px shrink-0" />
                    <SkeletonBlock className="h-3 w-16 shrink-0 rounded-md" />
                  </div>
                ))}
              </div>
            </div>

            <div className="max-xs:flex-row-reverse xs:w-25 xs:flex-col xs:items-stretch flex items-center gap-3 sm:w-28 lg:w-32">
              <SkeletonBlock className="xs:w-full aspect-square w-16 shrink-0 rounded-2xl" />
              <SkeletonPill className="xs:w-full xs:flex-none h-8 flex-1 lg:h-10" />
            </div>
          </div>
        </SkeletonCard>
      </div>

      <div className={cn("min-w-0", dashboardHomeColumnClass.article)}>
        <SkeletonCard>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="size-5 shrink-0 rounded-md" />
                <SkeletonBlock className="xs:h-5 h-4 w-36 max-w-full rounded-lg" />
              </div>

              <div className="mt-2 space-y-1.5">
                <SkeletonBlock className="h-3 w-full rounded-md" />
                <SkeletonBlock className="h-3 w-4/5 rounded-md" />
              </div>

              <SkeletonPill className="mt-4 h-9 w-24 lg:h-10" />
            </div>

            <SkeletonBlock className="xs:w-28 aspect-4/3 w-24 shrink-0 rounded-2xl sm:w-32 lg:w-40" />
          </div>
        </SkeletonCard>
      </div>
    </SkeletonScreen>
  );
}
