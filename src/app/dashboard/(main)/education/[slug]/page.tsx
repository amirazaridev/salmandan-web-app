import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { ArticleDetail } from "@/features/education/components/article-detail";
import { toEducationArticle, type ApiArticle } from "@/features/education/lib/api";
import { ApiError, apiFetch, getToken } from "@/shared/lib/api-server";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const article = (await apiFetch<ApiArticle>(`/articles/${encodeURIComponent(slug)}`)).data;
    return {
      title: `${article.title} | سامانه خودمراقبتی`,
      description: article.excerpt,
    };
  } catch {
    return { title: "مقاله یافت نشد | سامانه خودمراقبتی" };
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  if (!(await getToken())) {
    redirect("/login");
  }

  let article: ApiArticle;
  try {
    article = (await apiFetch<ApiArticle>(`/articles/${encodeURIComponent(slug)}`)).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  // Remount when the saved progress changes after a router.refresh().
  return (
    <ArticleDetail
      key={article.progress}
      article={toEducationArticle(article)}
    />
  );
}
