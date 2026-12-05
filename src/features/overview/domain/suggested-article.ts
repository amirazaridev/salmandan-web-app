import type { ArticleSummary } from "@/features/education/domain/types";

export type SuggestedArticle = Pick<
  ArticleSummary,
  "slug" | "title" | "excerpt" | "readMinutes" | "progress" | "coverImage"
>;

/** First unread article, falling back to the first one in the list. */
export function pickSuggestedArticle(
  articles: ArticleSummary[],
): SuggestedArticle | null {
  if (articles.length === 0) return null;

  const article = articles.find((item) => item.progress < 100) ?? articles[0];

  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    readMinutes: article.readMinutes,
    progress: article.progress,
    coverImage: article.coverImage,
  };
}
