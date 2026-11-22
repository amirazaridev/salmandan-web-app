import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/skeletons/skeleton-primitives";

const keyPointPlaceholders = Array.from({ length: 3 }, (_, index) => index);
const paragraphWidths = ["w-full", "w-11/12", "w-full", "w-4/5"];

export function ArticleSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری مقاله…"
      className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5 md:px-6 md:pt-6 lg:mx-auto lg:max-w-4xl lg:px-8 lg:pt-8"
    >
      <SkeletonBlock className="h-4 w-32 rounded-md" />

      <SkeletonCard padded={false} className="xs:p-5 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <SkeletonPill className="h-6 w-20" />
          <SkeletonBlock className="h-3 w-24 rounded-md" />
        </div>

        <div className="mt-3 space-y-2">
          <SkeletonBlock className="xs:h-6 h-5 w-full rounded-lg" />
          <SkeletonBlock className="xs:h-6 h-5 w-2/3 rounded-lg" />
        </div>

        <div className="mt-3 space-y-1.5">
          <SkeletonBlock className="h-3 w-full rounded-md" />
          <SkeletonBlock className="h-3 w-11/12 rounded-md" />
        </div>

        <div className="mt-3 flex items-center gap-2">
          <SkeletonBlock className="h-1.5 flex-1 rounded-full" />
          <SkeletonBlock className="h-3 w-20 shrink-0 rounded-md" />
        </div>
      </SkeletonCard>

      <SkeletonBlock className="rounded-card h-36 w-full sm:h-40" />

      <div className="flex flex-col gap-3">
        {paragraphWidths.map((width, index) => (
          <SkeletonBlock key={index} className={`h-3.5 rounded-md ${width}`} />
        ))}
      </div>

      <SkeletonCard glass="soft" padded={false} className="p-4">
        <div className="flex items-center gap-1.5">
          <SkeletonBlock className="size-4.5 rounded-md" />
          <SkeletonBlock className="h-4 w-24 rounded-lg" />
        </div>

        <div className="mt-3 flex flex-col gap-2.5">
          {keyPointPlaceholders.map((index) => (
            <div key={index} className="flex items-start gap-2">
              <SkeletonCircle className="mt-0.5 size-4 shrink-0" />
              <SkeletonBlock className="h-3 flex-1 rounded-md" />
            </div>
          ))}
        </div>
      </SkeletonCard>
    </SkeletonScreen>
  );
}
