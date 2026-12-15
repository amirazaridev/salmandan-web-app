import type { PrismaClient } from "../../src/generated/prisma/client";
import { seedArticles } from "../seed-data/articles";

export async function seedArticleCatalog(
  prisma: PrismaClient,
): Promise<number> {
  for (const article of seedArticles) {
    const data = {
      title: article.title,
      excerpt: article.excerpt,
      category: { connect: { slug: article.category } },
      readMinutes: article.readMinutes,
      content: article.content,
      keyPoints: article.keyPoints,
      coverImage: article.coverImage,
      isPublished: true,
      sortOrder: article.sortOrder,
    };

    await prisma.article.upsert({
      where: { slug: article.slug },
      update: data,
      create: { slug: article.slug, ...data },
    });
  }

  return seedArticles.length;
}
