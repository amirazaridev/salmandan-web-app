import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, PlayIcon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/components/ui/badge";
import { buttonVariants } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import { type ArticleCategoryPresentation } from "@/features/education/constants";
import type { ArticleSummary } from "@/features/education/domain/types";
import { coverImageUrl } from "@/features/education/domain/cover-image";
import { articleHref } from "@/shared/constants/routes";

export function ArticleCard({
  article,
  category,
}: {
  article: ArticleSummary;
  category: ArticleCategoryPresentation;
}) {
  const imageUrl = coverImageUrl(article.coverImage);
  const completed = article.progress === 100;

  return (
    <Link
      href={articleHref(article.slug)}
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
              "xs:w-24 xs:h-24 relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none lg:h-28 lg:w-28",
              category.placeholderClassName,
            )}
          >
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt=""
                fill
                unoptimized
                sizes="112px"
                className="object-cover"
              />
            ) : (
              <HugeiconsIcon
                icon={category.icon}
                className="xs:size-10 size-9 transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
                strokeWidth={1.4}
              />
            )}
            <span className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
            {completed && (
              <span className="bg-success absolute top-1 right-1 z-10 flex size-6 items-center justify-center rounded-full text-white shadow-md">
                <HugeiconsIcon
                  icon={Tick02Icon}
                  className="size-3.5"
                  strokeWidth={3}
                />
              </span>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            <div className="min-w-0">
              <Badge
                className={cn(
                  "h-6 gap-1 px-2 text-xs font-bold",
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

              <h3 className="text-foreground-strong group-hover:text-primary-800 xs:text-base mt-1.5 line-clamp-2 text-sm leading-snug font-bold transition-colors duration-300">
                {article.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
              <span className="text-subtle-foreground flex shrink-0 items-center gap-1 text-xs">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="size-3.5"
                  strokeWidth={1.8}
                />
                {article.readMinutes} دقیقه
              </span>

              <div className="xs:gap-1.5 flex min-w-10 flex-1 items-center gap-1">
                <span className="text-primary-700/80 shrink-0 text-xs font-bold">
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
                  "text-primary-700 group-hover:border-primary-600 group-hover:bg-primary-600 h-8 gap-1 border-white/70 bg-white/60 px-2 text-xs font-bold shadow-xs backdrop-blur-sm transition-colors duration-300 group-hover:text-white",
                )}
              >
                <HugeiconsIcon
                  icon={completed ? Tick02Icon : PlayIcon}
                  className="size-3.5"
                  strokeWidth={2.2}
                />
                {completed ? "مطالعه شد" : "ادامه مطالعه"}
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
