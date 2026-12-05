"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BookOpen02Icon } from "@hugeicons/core-free-icons";

import { GlassCard } from "@/shared/components/ui/glass-card";
import { ArticleCard } from "@/features/education/components/article-card";
import { CategoryFilter } from "@/features/education/components/category-filter";
import {
  articleCategoryPresentation,
  fallbackArticleCategory,
  type ArticleCategoryPresentation,
} from "@/features/education/constants";
import type {
  ArticleSummary,
  ReadingSummary,
} from "@/features/education/domain/types";
import type { CategorySummary } from "@/shared/types/category";
import { ReadingProgressCard } from "./reading-progress-card";

type EducationBrowserProps = {
  articles: ArticleSummary[];
  categories: CategorySummary[];
  summary: ReadingSummary;
};

export function EducationBrowser({
  articles,
  categories,
  summary,
}: EducationBrowserProps) {
  const [category, setCategory] = React.useState<string>("all");

  const categoryById = React.useMemo(() => {
    const map = new Map<string, ArticleCategoryPresentation>();
    for (const item of categories) {
      const presentation = articleCategoryPresentation(item);
      map.set(presentation.id, presentation);
    }
    return map;
  }, [categories]);

  const visibleArticles = React.useMemo(
    () =>
      category === "all"
        ? articles
        : articles.filter((article) => article.category === category),
    [articles, category],
  );

  return (
    <section
      aria-labelledby="education-list-title"
      className="flex flex-col gap-3"
    >
      <h2 id="education-list-title" className="sr-only">
        فهرست مقالات آموزشی
      </h2>

      <CategoryFilter
        categories={categories}
        value={category}
        onChange={setCategory}
      />

      <ReadingProgressCard summary={summary} />

      {visibleArticles.length > 0 ? (
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 xl:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              category={
                categoryById.get(article.category) ?? fallbackArticleCategory
              }
            />
          ))}
        </div>
      ) : (
        <GlassCard
          glass="soft"
          className="flex flex-col items-center gap-2 px-5 py-8 text-center"
        >
          <span className="bg-primary-100/70 text-primary-600 flex size-12 items-center justify-center rounded-full">
            <HugeiconsIcon
              icon={BookOpen02Icon}
              className="size-6"
              strokeWidth={1.6}
            />
          </span>
          <p className="text-foreground-strong text-sm font-bold">
            مقاله‌ای در این دسته پیدا نشد
          </p>
          <p className="text-subtle-foreground text-xs">
            دسته دیگری را انتخاب کنید.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
