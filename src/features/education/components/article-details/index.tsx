"use client";

import { GlassCard } from "@/shared/components/ui/glass-card";
import type { ArticleCategoryPresentation } from "@/features/education/constants";
import type { Article } from "@/features/education/domain/types";
import { coverImageUrl } from "@/features/education/domain/cover-image";
import { useArticleProgress } from "./use-article-progress";
import ReadingProgressBar from "./reading-progress-bar";
import BackToEducationLink from "./back-to-education-link";
import ArticleCover from "./article-cover";
import ArticleMeta from "./article-meta";
import ArticleHeader from "./article-header";
import ArticleBody from "./article-body";
import ArticleKeyPoints from "./article-key-points";
import MarkAsReadFooter from "./mark-as-read-footer";

export function ArticleDetail({
  article,
  category,
}: {
  article: Article;
  category: ArticleCategoryPresentation;
}) {
  const { progress, isSaving, completed, articleBodyRef, markAsCompleted } =
    useArticleProgress({
      slug: article.slug,
      initialProgress: article.progress,
    });

  return (
    <main className="flex flex-col px-4 pb-6 md:px-6 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8">
      <ReadingProgressBar
        progress={progress}
        completed={completed}
        articleTitle={article.title}
      />

      <BackToEducationLink />

      <GlassCard glass="card" className="mt-3 p-4 sm:p-5 lg:p-6">
        <ArticleCover
          imageUrl={coverImageUrl(article.coverImage) ?? null}
          category={category}
        />

        <ArticleMeta
          category={category}
          readMinutes={article.readMinutes}
          completed={completed}
        />

        <ArticleHeader title={article.title} excerpt={article.excerpt} />

        <ArticleBody ref={articleBodyRef} paragraphs={article.content} />

        <ArticleKeyPoints points={article.keyPoints} />

        <MarkAsReadFooter
          completed={completed}
          isSaving={isSaving}
          onComplete={markAsCompleted}
        />
      </GlassCard>
    </main>
  );
}
