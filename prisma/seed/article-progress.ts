import type { PrismaClient } from "../../src/generated/prisma/client";

const PROGRESS_BY_SLUG: Record<
  string,
  { progress: number; completed: boolean }
> = {
  "healthy-nutrition": { progress: 100, completed: true },
  "social-relationships": { progress: 45, completed: false },
};

export async function seedArticleProgress(
  prisma: PrismaClient,
  userId: number,
): Promise<number> {
  const articles = await prisma.article.findMany({
    where: { slug: { in: Object.keys(PROGRESS_BY_SLUG) } },
    select: { id: true, slug: true },
  });

  for (const article of articles) {
    const entry = PROGRESS_BY_SLUG[article.slug];
    if (!entry) continue;

    const completedAt = entry.completed ? new Date() : null;

    await prisma.articleProgress.upsert({
      where: { userId_articleId: { userId, articleId: article.id } },
      update: { progress: entry.progress, completedAt },
      create: {
        userId,
        articleId: article.id,
        progress: entry.progress,
        completedAt,
      },
    });
  }

  return articles.length;
}
