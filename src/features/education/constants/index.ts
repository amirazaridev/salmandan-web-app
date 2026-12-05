import { getCategoryIcon, type IconComponent } from "@/shared/constants/icons";
import {
  CATEGORY_TONE_STYLES,
  normalizeCategoryTone,
} from "@/shared/constants/category-tones";
import type { CategorySummary } from "@/shared/types/category";

export type ArticleCategoryPresentation = {
  id: string;
  label: string;
  icon: IconComponent;
  badgeClassName: string;
  placeholderClassName: string;
};

export function articleCategoryPresentation(
  category: CategorySummary,
): ArticleCategoryPresentation {
  const tone = CATEGORY_TONE_STYLES[normalizeCategoryTone(category.tone)];

  return {
    id: category.id,
    label: category.label,
    icon: getCategoryIcon(category.icon),
    badgeClassName: tone.badge,
    placeholderClassName: tone.placeholder,
  };
}

export const fallbackArticleCategory: ArticleCategoryPresentation =
  articleCategoryPresentation({
    id: "unknown",
    label: "دسته‌بندی نشده",
    icon: "book",
    tone: "blue",
  });

export const allCategoryPresentation = {
  id: "all",
  label: "همه مقالات",
  icon: getCategoryIcon("heart"),
};

export const studyTip =
  "با مطالعه این مقالات، قدمی بزرگ در مسیر سلامت و زندگی بهتر بردارید.";
