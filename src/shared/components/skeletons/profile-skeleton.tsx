import {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
} from "@/shared/components/skeletons/skeleton-primitives";

const personalRows = Array.from({ length: 5 }, (_, index) => index);
const medicalRows = Array.from({ length: 2 }, (_, index) => index);

function ProfileSectionSkeleton({ rows }: { rows: number[] }) {
  return (
    <section className="space-y-3">
      <div className="from-primary-100/90 to-primary-100/40 rounded-pill flex items-center justify-between gap-3 border border-white/70 bg-linear-to-l px-5 py-3 shadow-xs">
        <SkeletonBlock className="h-4 w-28 rounded-md" />
        <SkeletonBlock className="size-5 rounded-md" />
      </div>

      <SkeletonCard
        glass="soft"
        padded={false}
        className="divide-primary-100/80 divide-y"
      >
        {rows.map((index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-4 py-3 sm:px-5"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <SkeletonBlock className="h-3 w-24 rounded-md" />
              <SkeletonBlock className="h-3.5 w-2/3 rounded-md" />
            </div>
          </div>
        ))}
      </SkeletonCard>
    </section>
  );
}

export function ProfileSkeleton() {
  return (
    <SkeletonScreen
      label="در حال بارگذاری پروفایل…"
      className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5 md:px-6 md:pt-6 lg:px-8 lg:pt-8"
    >
      <SkeletonCard padded={false} className="p-4 sm:p-5">
        <div className="flex items-center gap-3 sm:gap-4">
          <SkeletonCircle className="size-16 shrink-0 sm:size-18" />

          <div className="min-w-0 flex-1 space-y-2">
            <SkeletonBlock className="h-3 w-20 rounded-md" />
            <SkeletonBlock className="h-6 w-40 max-w-full rounded-lg" />
            <SkeletonBlock className="h-3.5 w-28 rounded-md" />
          </div>

          <SkeletonPill className="h-8 w-16 shrink-0" />
        </div>
      </SkeletonCard>

      <ProfileSectionSkeleton rows={personalRows} />
      <ProfileSectionSkeleton rows={medicalRows} />

      <SkeletonCard
        glass="soft"
        padded={false}
        className="flex items-center gap-3 p-3.5 sm:p-4"
      >
        <SkeletonCircle className="size-10 shrink-0" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <SkeletonBlock className="h-3.5 w-32 rounded-md" />
          <SkeletonBlock className="h-3 w-full rounded-md" />
          <SkeletonBlock className="h-3 w-4/5 rounded-md" />
        </div>
      </SkeletonCard>

      <div className="flex flex-col gap-2.5 pt-1">
        <SkeletonPill className="h-14 w-full" />
      </div>
    </SkeletonScreen>
  );
}
