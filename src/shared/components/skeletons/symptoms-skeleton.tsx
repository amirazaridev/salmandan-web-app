import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

const facePlaceholders = Array.from({ length: 5 }, (_, index) => index);

export function SymptomsSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری حال امروز…"
      className="flex flex-col gap-4 px-4 pt-7 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:mx-auto lg:max-w-3xl lg:px-8 lg:pt-8"
    >
      {/* Progress */}
      <div className="px-1">
        <div className="mb-1.5 flex items-center justify-between">
          <SkeletonBlock className="h-3 w-24 rounded-md" />
          <SkeletonBlock className="h-3 w-8 rounded-md" />
        </div>
        <SkeletonBlock className="rounded-pill h-2 w-full" />
      </div>

      {/* Question card */}
      <SkeletonCard padded={false} className="px-4 py-6 sm:px-5">
        <div className="flex justify-center">
          <SkeletonPill className="mb-4 h-6 w-24" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <SkeletonBlock className="h-6 w-64 max-w-full rounded-lg sm:h-7" />
          <SkeletonBlock className="h-3 w-44 rounded-md" />
        </div>

        <div className="mt-6 flex items-start justify-between gap-1">
          {facePlaceholders.map((index) => (
            <div
              key={index}
              className="flex min-w-0 flex-1 flex-col items-center gap-2 px-0.5 py-1.5"
            >
              <SkeletonCircle className="size-12 shrink-0 sm:size-14" />
              <SkeletonBlock className="h-2.5 w-10 rounded-md" />
            </div>
          ))}
        </div>
      </SkeletonCard>

      {/* Navigation */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <SkeletonPill className="h-12 w-full" />
        <SkeletonPill className="h-12 w-full" />
      </div>
    </SkeletonScreen>
  );
}
