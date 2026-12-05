import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function ArticleKeyPoints({ points }: { points: string[] }) {
  return (
    <section className="border-success/15 bg-success-soft/45 mt-6 rounded-2xl border p-4">
      <h2 className="text-foreground-strong flex items-center gap-2 text-sm font-bold">
        <span className="bg-success flex size-6 items-center justify-center rounded-full text-white">
          <HugeiconsIcon
            icon={Tick02Icon}
            className="size-3.5"
            strokeWidth={2.8}
          />
        </span>
        نکات کلیدی
      </h2>

      <ul className="mt-3 flex flex-col gap-2.5">
        {points.map((point) => (
          <li
            key={point}
            className="text-primary-900/85 flex items-start gap-2 text-sm leading-7"
          >
            <span className="bg-success/15 text-success mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full">
              <HugeiconsIcon
                icon={Tick02Icon}
                className="size-2.5"
                strokeWidth={3}
              />
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}