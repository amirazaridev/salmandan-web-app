import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

const featurePlaceholders = Array.from({ length: 3 }, (_, index) => index);

export function LandingSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری صفحه اصلی…"
      className="relative mx-auto flex min-h-dvh w-full max-w-6xl flex-col overflow-hidden px-6 md:px-10 md:pb-10"
    >
      <div className="relative flex flex-1 flex-col md:grid md:grid-cols-2 md:items-center md:gap-10 md:py-10 lg:gap-16 lg:py-12">
        <div className="relative z-10 pt-10 md:pt-0">
          <SkeletonBlock className="h-12 w-44 rounded-2xl" />

          <div className="mt-8 hidden items-center gap-3 md:flex lg:gap-4">
            <SkeletonPill className="h-12 w-36" />
            <SkeletonPill className="h-12 w-28" />
          </div>
        </div>

        <SkeletonBlock className="mt-24 h-[52vh] min-h-72 w-full rounded-4xl md:mt-0 md:h-80" />
      </div>

      <div className="mt-2 grid gap-4 sm:gap-5 lg:grid-cols-3">
        {featurePlaceholders.map((index) => (
          <SkeletonCard
            key={index}
            glass="soft"
            padded={false}
            className="flex min-h-37.5 items-center gap-4 px-5 py-5"
          >
            <div className="min-w-0 flex-1 space-y-2.5">
              <SkeletonBlock className="h-5 w-40 max-w-full rounded-lg" />
              <SkeletonBlock className="h-3 w-full rounded-md" />
              <SkeletonBlock className="h-3 w-3/4 rounded-md" />
            </div>
            <SkeletonBlock className="size-16 shrink-0 rounded-2xl md:size-20" />
          </SkeletonCard>
        ))}
      </div>

      <div className="mt-5 flex flex-col items-center gap-3 pb-6 md:hidden">
        <SkeletonPill className="h-14 w-full max-w-md" />
        <SkeletonBlock className="h-4 w-44 rounded-md" />
      </div>
    </SkeletonScreen>
  );
}
