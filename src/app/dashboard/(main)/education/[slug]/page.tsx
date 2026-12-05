import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleDetail } from "@/features/education/components/article-details";
import {
  articleCategoryPresentation,
  fallbackArticleCategory,
} from "@/features/education/constants";
import {
  loadArticle,
  loadArticleCategories,
  loadArticleForMetadata,
  loadArticleSlugs,
} from "@/features/education/domain/load-education";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await loadArticleSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticleForMetadata(slug);

  if (!article) return { title: "مقاله یافت نشد" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [article, categories] = await Promise.all([
    loadArticle(slug),
    loadArticleCategories(),
  ]);

  if (!article) notFound();

  const category = categories.find((item) => item.id === article.category);

  return (
    <ArticleDetail
      key={article.progress}
      article={article}
      category={
        category
          ? articleCategoryPresentation(category)
          : fallbackArticleCategory
      }
    />
  );
}
