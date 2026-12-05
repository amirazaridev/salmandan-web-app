import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

const keyPointPlaceholders = Array.from({ length: 3 }, (_, index) => index);
const paragraphWidths = ["w-full", "w-11/12", "w-full", "w-4/5"];

export function ArticleSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری مقاله…"
      className="flex flex-col px-4 pb-6 md:px-6 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8"
    >
      {/* Reading progress */}
      <div className="sticky top-0 z-30 -mx-4 flex items-center gap-3 border-b border-white/60 bg-white/70 px-4 py-2.5 backdrop-blur-xl md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <SkeletonBlock className="h-3 w-20 shrink-0 rounded-md" />
        <SkeletonBlock className="h-1.5 flex-1 rounded-full" />
      </div>

      <SkeletonBlock className="mt-3 h-4 w-32 rounded-md" />

      <SkeletonCard padded={false} className="mt-3 p-4 sm:p-5 lg:p-6">
        {/* Cover banner */}
        <SkeletonBlock className="-mx-4 -mt-4 mb-4 h-36 rounded-none sm:-mx-5 sm:-mt-5 sm:h-40 lg:-mx-6 lg:-mt-6 lg:mb-5 lg:h-48" />

        <div className="flex flex-wrap items-center gap-2">
          <SkeletonPill className="h-6 w-20" />
          <SkeletonBlock className="h-3 w-24 rounded-md" />
        </div>

        <div className="mt-3 space-y-2">
          <SkeletonBlock className="h-5 w-full rounded-lg sm:h-6" />
          <SkeletonBlock className="h-5 w-2/3 rounded-lg sm:h-6" />
        </div>

        <div className="mt-2 space-y-1.5">
          <SkeletonBlock className="h-3 w-full rounded-md" />
          <SkeletonBlock className="h-3 w-11/12 rounded-md" />
        </div>

        <SkeletonBlock className="my-5 h-px w-full rounded-none" />

        <div className="flex flex-col gap-4">
          {paragraphWidths.map((width, index) => (
            <div key={index} className="flex flex-col gap-2">
              <SkeletonBlock className={`h-3.5 rounded-md ${width}`} />
              <SkeletonBlock className="h-3.5 w-full rounded-md" />
              <SkeletonBlock className="h-3.5 w-10/12 rounded-md" />
            </div>
          ))}
        </div>

        <SkeletonCard
          glass="soft"
          padded={false}
          className="mt-6 rounded-2xl p-4"
        >
          <div className="flex items-center gap-2">
            <SkeletonCircle className="size-6 shrink-0" />
            <SkeletonBlock className="h-4 w-24 rounded-lg" />
          </div>

          <div className="mt-3 flex flex-col gap-2.5">
            {keyPointPlaceholders.map((index) => (
              <div key={index} className="flex items-start gap-2">
                <SkeletonCircle className="mt-1.5 size-4 shrink-0" />
                <SkeletonBlock className="h-3 flex-1 rounded-md" />
              </div>
            ))}
          </div>
        </SkeletonCard>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/70 pt-5">
          <SkeletonBlock className="h-3 w-40 rounded-md" />
          <SkeletonPill className="h-10 w-40" />
        </div>
      </SkeletonCard>
    </SkeletonScreen>
  );
}
