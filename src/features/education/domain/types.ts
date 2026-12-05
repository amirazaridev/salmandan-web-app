import type { ReadingSummary } from "@/features/education/domain/reading-summary";
import type { CategorySummary } from "@/shared/types/category";

export type { ReadingSummary };

/**
 * Serializable article payload without the long body.
 * This is what the list views (education list, dashboard home) receive, so the
 * heavy `content` / `keyPoints` JSON columns stay out of the list query.
 */
export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  progress: number;
  coverImage?: string | null;
};

/** Full article including the body; only the detail page needs it. */
export type Article = ArticleSummary & {
  content: string[];
  keyPoints: string[];
};

/** Minimal fields used by `generateMetadata`. */
export type ArticleMetadata = Pick<
  ArticleSummary,
  "slug" | "title" | "excerpt"
>;

export type EducationPayload = {
  categories: CategorySummary[];
  articles: ArticleSummary[];
  readingSummary: ReadingSummary;
};
