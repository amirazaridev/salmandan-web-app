import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

export function EmergencySkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری تماس اضطراری…"
      className="flex flex-col gap-5 px-4 pt-5 pb-4 sm:gap-6 md:px-6 lg:px-8 lg:pt-8"
    >
      <SkeletonBlock className="rounded-card mx-auto mt-10 aspect-16/11 w-full max-w-sm" />

      <section className="flex flex-col items-center gap-2 text-center">
        <SkeletonPill className="mt-6 mb-1 h-6 w-20" />
        <SkeletonBlock className="h-7 w-52 max-w-full rounded-lg" />
        <SkeletonBlock className="h-3 w-64 max-w-full rounded-md" />
        <SkeletonBlock className="h-3 w-52 max-w-full rounded-md" />
      </section>

      <SkeletonCard padded={false} className="px-4 py-5 sm:px-5 sm:py-6">
        <div className="flex flex-col gap-3.5">
          <SkeletonPill className="h-16 w-full" />

          <div className="flex items-center gap-3" aria-hidden="true">
            <SkeletonBlock className="h-px flex-1" />
            <SkeletonBlock className="h-3 w-5 rounded-md" />
            <SkeletonBlock className="h-px flex-1" />
          </div>

          <SkeletonPill className="h-16 w-full" />
        </div>
      </SkeletonCard>

      <div className="flex flex-col items-center gap-1.5">
        <SkeletonBlock className="h-3 w-64 max-w-full rounded-md" />
        <SkeletonBlock className="h-3 w-44 max-w-full rounded-md" />
      </div>
    </SkeletonScreen>
  );
}
