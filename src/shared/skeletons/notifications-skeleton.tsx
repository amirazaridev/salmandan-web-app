import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/skeletons/skeleton-primitives";

const tabPlaceholders = Array.from({ length: 3 }, (_, index) => index);
const notificationPlaceholders = Array.from({ length: 3 }, (_, index) => index);

export function NotificationsSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری اعلان‌ها…"
      className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:mx-auto lg:max-w-4xl lg:px-8 lg:pt-8"
    >
      <div className="flex flex-col items-center gap-2">
        <SkeletonBlock className="h-7 w-24 rounded-lg" />
        <SkeletonBlock className="h-3 w-48 max-w-full rounded-md" />
      </div>

      {/* Tabs */}
      <div className="rounded-pill grid grid-cols-3 gap-1 border border-white/70 bg-white/60 p-1 shadow-xs backdrop-blur-xl">
        {tabPlaceholders.map((index) => (
          <SkeletonPill key={index} className="h-9 w-full" />
        ))}
      </div>

      <div className="flex justify-end px-1">
        <SkeletonBlock className="rounded-pill h-8 w-44" />
      </div>

      <div className="flex flex-col gap-3">
        {notificationPlaceholders.map((index) => (
          <SkeletonCard
            key={index}
            padded={false}
            className="px-3 py-4 sm:px-4"
          >
            <div className="flex items-start gap-3">
              <SkeletonBlock className="mt-0.5 size-11 shrink-0 rounded-2xl sm:size-12" />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <SkeletonBlock className="h-2.5 w-16 rounded-md" />
                  {index === 0 ? (
                    <SkeletonCircle className="size-2 shrink-0" />
                  ) : null}
                </div>

                <SkeletonBlock className="h-4 w-40 max-w-full rounded-lg" />
                <SkeletonBlock className="h-3 w-32 rounded-md" />

                <div className="space-y-1.5">
                  <SkeletonBlock className="h-3 w-full rounded-md" />
                  <SkeletonBlock className="h-3 w-4/5 rounded-md" />
                </div>
              </div>
            </div>
          </SkeletonCard>
        ))}
      </div>
    </SkeletonScreen>
  );
}
