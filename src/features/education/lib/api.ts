import type { EducationArticle } from "@/features/education/data/education-data";

export type ApiCategory = { id: string; label: string };

export type ApiArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  progress: number;
  coverImage?: string | null;
  content: string[];
  keyPoints: string[];
};

export type ReadingSummary = {
  percent: number;
  readCount: number;
  totalCount: number;
  totalTime: string;
};

export type EducationPayload = {
  categories: ApiCategory[];
  articles: ApiArticle[];
  readingSummary: ReadingSummary;
};

const KNOWN_CATEGORIES = new Set(["physical", "social", "mental", "spiritual"]);

export function toEducationArticle(article: ApiArticle): EducationArticle {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: KNOWN_CATEGORIES.has(article.category)
      ? (article.category as EducationArticle["category"])
      : "physical",
    readMinutes: article.readMinutes,
    progress: article.progress,
    coverImage: article.coverImage ?? undefined,
    content: article.content,
    keyPoints: article.keyPoints,
  };
}

/**
 * The API may return either "/images/education/zisti.png" or an absolute
 * internal URL like "http://nginx/images/education/zisti.png".
 * Both become "/api/images/education/zisti.png" (served by the Next BFF).
 */
export function imageProxyUrl(coverImage?: string | null): string | undefined {
  if (!coverImage) return undefined;

  let path = coverImage;
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return undefined;
    }
  }

  const match = path.match(/\/images\/(education\/[a-z]+\.png)$/i);
  return match ? `/api/images/${match[1]}` : undefined;
}
