import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/skeletons/skeleton-primitives";

const filterPlaceholders = Array.from({ length: 4 }, (_, index) => index);
const reminderPlaceholders = Array.from({ length: 3 }, (_, index) => index);

export function RemindersSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری برنامه…"
      className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8"
    >
      <div className="flex flex-col items-center gap-2">
        <SkeletonBlock className="h-7 w-48 max-w-full rounded-lg" />
        <SkeletonBlock className="h-3 w-36 rounded-md" />
      </div>

      {/* Date navigator */}
      <div className="rounded-pill flex items-center justify-between gap-2 border border-white/70 bg-white/65 px-2 py-2 shadow-sm backdrop-blur-xl">
        <SkeletonCircle className="size-9 shrink-0" />
        <div className="flex items-center gap-1.5">
          <SkeletonBlock className="h-4 w-32 rounded-md sm:w-40" />
          <SkeletonCircle className="size-6 shrink-0" />
        </div>
        <SkeletonCircle className="size-9 shrink-0" />
      </div>

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterPlaceholders.map((index) => (
          <SkeletonPill key={index} className="h-9 w-20 shrink-0" />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {reminderPlaceholders.map((index) => (
          <SkeletonCard
            key={index}
            padded={false}
            className="px-3 py-4 sm:px-4"
          >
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

        {/* Progress */}
        <SkeletonCard padded={false} className="px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <SkeletonCircle className="size-[72px] shrink-0" />
            <span className="bg-primary-200/50 h-12 w-px shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <SkeletonBlock className="h-4 w-24 rounded-md" />
              <SkeletonBlock className="h-3 w-36 max-w-full rounded-md" />
            </div>
            <SkeletonCircle className="size-10 shrink-0" />
          </div>
        </SkeletonCard>
      </div>
    </SkeletonScreen>
  );
}
