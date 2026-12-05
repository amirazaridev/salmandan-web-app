import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

const categoryPlaceholders = Array.from({ length: 5 }, (_, index) => index);
const articlePlaceholders = Array.from({ length: 3 }, (_, index) => index);

export function EducationSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری آموزش‌ها…"
      className="flex flex-col gap-4 px-4 pt-7 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8"
    >
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          {categoryPlaceholders.map((index) => (
            <SkeletonPill key={index} className="xs:h-10 xs:w-24 h-9 w-20" />
          ))}
        </div>

        {/* Reading progress */}
        <SkeletonCard padded={false} className="xs:p-4 p-3">
          <div className="xs:flex-row xs:items-center xs:gap-2 flex flex-col-reverse gap-3">
            <div className="xs:border-e xs:border-primary-200/50 border-primary-200/50 xs:flex-col xs:items-start xs:gap-1 xs:border-t-0 xs:pe-2 xs:pt-0 flex items-center justify-center gap-2 border-t pt-2.5">
              <SkeletonBlock className="size-4.5 shrink-0 rounded-md" />
              <div className="xs:items-start flex flex-col items-center gap-1">
                <SkeletonBlock className="h-2.5 w-16 rounded-md" />
                <SkeletonBlock className="h-3 w-12 rounded-md" />
              </div>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <SkeletonBlock className="size-5 shrink-0 rounded-md" />
                  <SkeletonBlock className="h-3.5 w-40 max-w-full rounded-md" />
                </div>
                <SkeletonBlock className="h-3 w-36 max-w-full rounded-md" />
              </div>
              <SkeletonCircle className="size-[72px] shrink-0" />
            </div>
          </div>
        </SkeletonCard>

        <div className="flex flex-col gap-3">
          {articlePlaceholders.map((index) => (
            <SkeletonCard key={index} padded={false} className="xs:p-4 p-3">
              <div className="xs:gap-3 flex items-start gap-2.5">
                <SkeletonBlock className="xs:size-24 size-20 shrink-0 rounded-2xl" />

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div className="min-w-0">
                    <SkeletonPill className="h-6 w-20" />
                    <div className="mt-1.5 space-y-1.5">
                      <SkeletonBlock className="h-3.5 w-full rounded-md" />
                      <SkeletonBlock className="h-3.5 w-3/4 rounded-md" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <SkeletonBlock className="h-3 w-16 shrink-0 rounded-md" />
                    <div className="flex min-w-10 flex-1 items-center gap-1.5">
                      <SkeletonBlock className="h-3 w-7 shrink-0 rounded-md" />
                      <SkeletonBlock className="h-1.5 flex-1 rounded-full" />
                    </div>
                    <SkeletonPill className="h-7 w-24" />
                  </div>
                </div>
              </div>
            </SkeletonCard>
          ))}
        </div>
      </section>

      {/* Study tip */}
      <div className="rounded-card to-primary-100/40 flex items-center gap-2.5 border border-white/60 bg-linear-to-b from-white/70 via-white/50 px-3.5 py-2.5 shadow-xs backdrop-blur-xl">
        <SkeletonBlock className="size-5 shrink-0 rounded-md" />
        <div className="flex-1 space-y-1.5">
          <SkeletonBlock className="h-2.5 w-full rounded-md" />
          <SkeletonBlock className="h-2.5 w-2/3 rounded-md" />
        </div>
      </div>
    </SkeletonScreen>
  );
}
