import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Clock01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { GlassCard } from "@/shared/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import {
  articleCategories,
  type EducationArticle,
} from "@/features/education/data/education-data";

export function ArticleDetail({ article }: { article: EducationArticle }) {
  const category = articleCategories[article.category];

  return (
    <main className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5">
      <Link
        href="/dashboard/education"
        className="text-primary-700 focus-visible:ring-primary-400/70 hover:text-primary-900 inline-flex w-fit items-center gap-1.5 rounded-full py-1 text-xs font-bold transition-colors outline-none focus-visible:ring-2"
      >
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          className="size-4"
          strokeWidth={2.2}
        />
        بازگشت به آموزش‌ها
      </Link>

      <GlassCard glass="card" className="xs:p-5 p-4">
        <div className="flex flex-wrap items-center gap-2">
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

          <span className="text-subtle-foreground xs:text-[0.68rem] flex items-center gap-1 text-[0.62rem]">
            <HugeiconsIcon
              icon={Clock01Icon}
              className="size-3.5"
              strokeWidth={1.8}
            />
            {article.readMinutes} دقیقه مطالعه
          </span>
        </div>

        <h1 className="text-foreground-strong xs:text-xl mt-2 text-lg leading-snug font-bold">
          {article.title}
        </h1>

        <p className="text-subtle-foreground xs:text-[0.8rem] mt-2 text-[0.72rem] leading-relaxed">
          {article.excerpt}
        </p>

        <div className="mt-3 flex items-center gap-2">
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
          <span className="text-primary-700/80 xs:text-[0.66rem] shrink-0 text-[0.62rem] font-bold">
            {article.progress}٪ مطالعه شده
          </span>
        </div>
      </GlassCard>

      <div
        aria-hidden="true"
        className={cn(
          "rounded-card relative flex h-36 items-center justify-center overflow-hidden bg-linear-to-br sm:h-40",
          category.placeholderClassName,
        )}
      >
        <HugeiconsIcon
          icon={category.icon}
          className="size-16 opacity-70"
          strokeWidth={1.2}
        />
        <span className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
      </div>

      <article className="flex flex-col gap-3">
        <h2 className="sr-only">متن مقاله</h2>
        {article.content.map((paragraph, index) => (
          <p
            key={index}
            className="text-primary-900/80 xs:text-[0.85rem] text-[0.78rem] leading-6"
          >
            {paragraph}
          </p>
        ))}
      </article>

      <GlassCard glass="soft" className="p-4">
        <h2 className="text-foreground-strong flex items-center gap-1.5 text-sm font-bold">
          <HugeiconsIcon
            icon={Tick02Icon}
            className="text-success size-4.5"
            strokeWidth={2.2}
          />
          نکات کلیدی
        </h2>

        <ul className="mt-2.5 flex flex-col gap-2">
          {article.keyPoints.map((point) => (
            <li
              key={point}
              className="text-primary-900/80 xs:text-[0.82rem] flex items-start gap-2 text-[0.74rem] leading-relaxed"
            >
              <span className="bg-success-soft text-success mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full">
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
      </GlassCard>
    </main>
  );
}
