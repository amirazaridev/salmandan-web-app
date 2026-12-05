import "server-only";

import type {
  Article,
  ArticleMetadata,
  EducationPayload,
} from "@/features/education/domain/types";
import type { CategorySummary } from "@/shared/types/category";
import { readingSummary } from "@/features/education/domain/reading-summary";
import { requireUser } from "@/server/auth/session";
import {
  findPublishedArticle,
  findPublishedArticleMetadata,
  listArticleCategories,
  listPublishedArticleSlugs,
  listPublishedArticles,
} from "@/features/education/server/article.repository";

export async function loadArticleCategories(): Promise<CategorySummary[]> {
  return listArticleCategories();
}

export async function loadArticleSlugs(): Promise<string[]> {
  return listPublishedArticleSlugs();
}

export async function loadEducation(): Promise<EducationPayload> {
  const user = await requireUser();
  const [articles, categories] = await Promise.all([
    listPublishedArticles(user.id),
    loadArticleCategories(),
  ]);

  return {
    categories,
    articles,
    readingSummary: readingSummary(articles),
  };
}

export async function loadArticle(slug: string): Promise<Article | null> {
  const user = await requireUser();
  return findPublishedArticle(user.id, slug);
}

export async function loadArticleForMetadata(
  slug: string,
): Promise<ArticleMetadata | null> {
  return findPublishedArticleMetadata(slug);
}
