import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/server/db/prisma";
import type {
  Article,
  ArticleMetadata,
  ArticleSummary,
} from "@/features/education/domain/types";
import type { CategorySummary } from "@/shared/types/category";

type ArticleSummaryRow = Prisma.ArticleGetPayload<{
  select: {
    slug: true;
    title: true;
    excerpt: true;
    readMinutes: true;
    coverImage: true;
    category: { select: { slug: true } };
  };
}>;

type ArticleWithCategory = Prisma.ArticleGetPayload<{
  include: { category: { select: { slug: true } } };
}>;

function toSummary(
  article: ArticleSummaryRow,
  progress: number,
): ArticleSummary {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category.slug,
    readMinutes: article.readMinutes,
    progress,
    coverImage: article.coverImage,
  };
}

function mapArticle(article: ArticleWithCategory, progress: number): Article {
  return {
    ...toSummary(article, progress),
    content: (article.content ?? []) as string[],
    keyPoints: (article.keyPoints ?? []) as string[],
  };
}

export async function listArticleCategories(): Promise<CategorySummary[]> {
  const categories = await prisma.articleCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return categories.map((category) => ({
    id: category.slug,
    label: category.label,
    icon: category.icon,
    tone: category.tone,
  }));
}

export async function listPublishedArticleSlugs(): Promise<string[]> {
  const rows = await prisma.article.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { slug: true },
  });

  return rows.map((row) => row.slug);
}

async function progressMap(userId: number, articleIds: number[]) {
  if (articleIds.length === 0) return new Map<number, number>();

  const rows = await prisma.articleProgress.findMany({
    where: { userId, articleId: { in: articleIds } },
    select: { articleId: true, progress: true },
  });

  return new Map(rows.map((row) => [row.articleId, row.progress]));
}

export async function listPublishedArticles(
  userId: number,
): Promise<ArticleSummary[]> {
  const articles = await prisma.article.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      readMinutes: true,
      coverImage: true,
      category: { select: { slug: true } },
    },
  });

  const progress = await progressMap(
    userId,
    articles.map((article) => article.id),
  );

  return articles.map((article) =>
    toSummary(article, progress.get(article.id) ?? 0),
  );
}

export async function findPublishedArticle(
  userId: number,
  slug: string,
): Promise<Article | null> {
  const article = await prisma.article.findFirst({
    where: { slug, isPublished: true },
    include: { category: { select: { slug: true } } },
  });

  if (!article) return null;

  const progress = await prisma.articleProgress.findUnique({
    where: { userId_articleId: { userId, articleId: article.id } },
    select: { progress: true },
  });

  return mapArticle(article, progress?.progress ?? 0);
}

export async function findPublishedArticleMetadata(
  slug: string,
): Promise<ArticleMetadata | null> {
  return prisma.article.findFirst({
    where: { slug, isPublished: true },
    select: { slug: true, title: true, excerpt: true },
  });
}

export async function updateArticleProgress(
  userId: number,
  slug: string,
  progress: number,
): Promise<Article | null> {
  const article = await prisma.article.findFirst({
    where: { slug, isPublished: true },
    select: { id: true },
  });

  if (!article) return null;

  const existing = await prisma.articleProgress.findUnique({
    where: { userId_articleId: { userId, articleId: article.id } },
    select: { completedAt: true },
  });

  const completedAt =
    progress === 100
      ? (existing?.completedAt ?? new Date())
      : (existing?.completedAt ?? null);

  await prisma.articleProgress.upsert({
    where: { userId_articleId: { userId, articleId: article.id } },
    create: { userId, articleId: article.id, progress, completedAt },
    update: { progress, completedAt },
  });

  return findPublishedArticle(userId, slug);
}
