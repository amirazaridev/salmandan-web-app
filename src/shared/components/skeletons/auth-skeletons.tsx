import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

export function LoginSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری صفحه ورود…"
      className="flex w-full max-w-md flex-col items-center"
    >
      <SkeletonBlock className="-mb-15 h-24 w-40 rounded-3xl md:w-50" />

      <SkeletonCard
        glass="soft"
        padded={false}
        className="relative w-full rounded-t-[3.5rem] px-3 py-6 shadow-xl sm:p-8"
      >
        <div className="mt-10 flex flex-col items-center gap-3">
          <SkeletonBlock className="h-9 w-40 rounded-xl sm:h-10" />
          <SkeletonBlock className="h-4 w-64 max-w-full rounded-md" />
          <SkeletonPill className="mt-1 h-0.5 w-28" />
        </div>

        <div className="mt-7 space-y-4">
          <SkeletonBlock className="h-14 w-full rounded-4xl" />
          <SkeletonBlock className="h-14 w-full rounded-4xl" />

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2.5">
              <SkeletonCircle className="size-6" />
              <SkeletonBlock className="h-3.5 w-24 rounded-md" />
            </div>
            <SkeletonBlock className="h-3.5 w-36 rounded-md" />
          </div>

          <SkeletonPill className="mt-2 h-14 w-full" />
        </div>

        <div className="mt-4 flex items-center gap-3" aria-hidden="true">
          <SkeletonBlock className="h-px flex-1" />
          <SkeletonBlock className="h-4 w-5 rounded-md" />
          <SkeletonBlock className="h-px flex-1" />
        </div>

        <SkeletonPill className="mt-4 h-14 w-full" />
      </SkeletonCard>
    </SkeletonScreen>
  );
}

const signupStepPlaceholders = Array.from({ length: 3 }, (_, index) => index);

export function SignupSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری صفحه ثبت‌نام…"
      className="mt-8 w-full max-w-md"
    >
      <div className="relative">
        <SkeletonBlock className="absolute -top-9 left-1/2 z-10 size-18 -translate-x-1/2 rounded-3xl" />

        <SkeletonCard
          glass="soft"
          padded={false}
          className="relative rounded-[2.5rem] px-5 pt-12 pb-5 shadow-xl sm:px-8 sm:pt-18 sm:pb-8"
        >
          <div className="flex flex-col items-center gap-3">
            <SkeletonPill className="h-6 w-24" />

            <div className="flex w-full items-start justify-between">
              {signupStepPlaceholders.map((index) => (
                <div
                  key={index}
                  className="flex w-1/3 flex-col items-center gap-2.5"
                >
                  <SkeletonCircle className="size-10" />
                  <SkeletonBlock className="h-3 w-14 rounded-md" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 space-y-3">
            <div className="flex flex-col items-center gap-3">
              <SkeletonBlock className="h-6 w-56 max-w-full rounded-lg" />
              <SkeletonBlock className="h-3.5 w-64 max-w-full rounded-md" />
            </div>

            <div className="space-y-4">
              <SkeletonBlock className="h-14 w-full rounded-4xl" />
              <SkeletonBlock className="h-14 w-full rounded-4xl" />
            </div>

            <SkeletonPill className="mt-2 h-14 w-full" />
          </div>

          <div className="mt-4 flex items-center gap-3" aria-hidden="true">
            <SkeletonBlock className="h-px flex-1" />
            <SkeletonBlock className="h-4 w-5 rounded-md" />
            <SkeletonBlock className="h-px flex-1" />
          </div>

          <SkeletonPill className="mt-4 h-14 w-full" />
        </SkeletonCard>
      </div>
    </SkeletonScreen>
  );
}
