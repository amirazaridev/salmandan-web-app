import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function ReadingProgressBar({
  progress,
  completed,
  articleTitle,
}: {
  progress: number;
  completed: boolean;
  articleTitle: string;
}) {
  return (
    <div className="sticky top-0 z-30 -mx-4 flex items-center gap-3 border-b border-white/60 bg-white/70 px-4 py-2.5 backdrop-blur-xl md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
      <span className="text-primary-700/85 flex shrink-0 items-center gap-1 text-[11px] font-bold">
        {completed ? (
          <>
            <HugeiconsIcon
              icon={Tick02Icon}
              className="size-3.5"
              strokeWidth={2.8}
            />
            خوانده شد
          </>
        ) : (
          `${progress}٪ مطالعه شده`
        )}
      </span>
      <span
        role="progressbar"
        aria-label={`میزان مطالعه ${articleTitle}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="bg-primary-100/90 h-1.5 flex-1 overflow-hidden rounded-full"
      >
        <span
          className="from-primary-400 to-primary-600 block h-full rounded-full bg-linear-to-l transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </span>
    </div>
  );
}