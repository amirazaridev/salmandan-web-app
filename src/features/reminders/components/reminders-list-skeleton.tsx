import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonPill,
} from "@/shared/components/skeletons/skeleton-primitives";

const ROW_COUNT = 3;
const rows = Array.from({ length: ROW_COUNT }, (_, index) => index);

export function RemindersListSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="flex flex-col gap-3"
    >
      <span className="sr-only">در حال بارگذاری برنامه‌های این روز…</span>

      {rows.map((index) => (
        <SkeletonCard key={index} padded={false} className="px-3 py-4 sm:px-4">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <SkeletonBlock className="h-4 w-32 max-w-full rounded-lg" />
                <SkeletonPill className="h-6 w-16 shrink-0" />
              </div>

              <div className="mt-2 space-y-1.5">
                <SkeletonBlock className="h-3 w-full rounded-md" />
                <SkeletonBlock className="h-3 w-3/4 rounded-md" />
              </div>

              <SkeletonPill className="mt-3 h-8 w-32 max-w-44" />
            </div>

            <SkeletonBlock className="size-12 shrink-0 rounded-2xl sm:size-14" />
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}
