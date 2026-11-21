import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, PlayIcon } from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { buttonVariants } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import {
  articleCategories,
  type EducationArticle,
} from "@/features/education/data/education-data";

export function ArticleCard({ article }: { article: EducationArticle }) {
  const category = articleCategories[article.category];

  return (
    <Link
      href={`/dashboard/education/${article.slug}`}
      aria-label={`ادامه مطالعه ${article.title}`}
      className="group rounded-card focus-visible:ring-primary-400/70 block transition-transform duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.99] motion-reduce:transition-none"
    >
      <GlassCard
        glass="card"
        className="xs:p-4 group-focus-visible:border-primary-300/80 group-hover:border-primary-300/80 p-3 transition-[translate,box-shadow,border-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:shadow-[0_20px_40px_-16px_rgb(37_99_235/0.45)] group-focus-visible:-translate-y-0.5 group-focus-visible:shadow-[0_20px_40px_-16px_rgb(37_99_235/0.45)] motion-reduce:transform-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-[translate,opacity] duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100 motion-reduce:hidden"
        />

        <div className="xs:gap-3 relative flex items-start gap-2.5">
          <div
            aria-hidden="true"
            className={cn(
              "xs:w-24 xs:h-24 relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none",
              category.placeholderClassName,
            )}
          >
            <HugeiconsIcon
              icon={category.icon}
              className="xs:size-10 size-9 transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
              strokeWidth={1.4}
            />
            <span className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            <div className="min-w-0">
              <Badge
                className={cn(
                  "h-6 gap-1 px-2 text-[0.62rem] font-bold",
                  category.badgeClassName,
                )}
              >
                <HugeiconsIcon
                  icon={category.icon}
                  className="size-3"
                  strokeWidth={2.2}
                />
                {category.label}
              </Badge>

              <h3 className="text-foreground-strong xs:text-[0.92rem] group-hover:text-primary-800 mt-1.5 line-clamp-2 text-[0.82rem] leading-snug font-bold transition-colors duration-300">
                {article.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
              <span className="text-subtle-foreground xs:text-[0.68rem] flex shrink-0 items-center gap-1 text-[0.62rem]">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="size-3.5"
                  strokeWidth={1.8}
                />
                {article.readMinutes} دقیقه
              </span>

              <div className="xs:gap-1.5 flex min-w-10 flex-1 items-center gap-1">
                <span className="text-primary-700/80 xs:text-[0.66rem] shrink-0 text-[0.6rem] font-bold">
                  {article.progress}٪
                </span>
                <span
                  role="progressbar"
                  aria-label={`میزان مطالعه ${article.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={article.progress}
                  className="bg-primary-100/90 h-1.5 flex-1 overflow-hidden rounded-full"
                >
                  <span
                    className="from-primary-400 to-primary-600 block h-full rounded-full bg-linear-to-l"
                    style={{ width: `${article.progress}%` }}
                  />
                </span>
              </div>

              <span
                className={cn(
                  buttonVariants({ variant: "secondary", size: "xs" }),
                  "text-primary-700 xs:h-8 xs:px-2 xs:text-[0.66rem] group-hover:border-primary-600 group-hover:bg-primary-600 h-7 gap-1 border-white/70 bg-white/60 px-2 text-[0.62rem] font-bold shadow-xs backdrop-blur-sm transition-colors duration-300 group-hover:text-white",
                )}
              >
                <HugeiconsIcon
                  icon={PlayIcon}
                  className="size-3.5"
                  strokeWidth={2.2}
                />
                ادامه مطالعه
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
