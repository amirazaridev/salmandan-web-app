import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  BodyPartMuscleIcon,
  BrainIcon,
  FlowerIcon,
  HeartCheckIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

type IconData = ComponentProps<typeof HugeiconsIcon>["icon"];

export type ArticleCategoryId = "physical" | "social" | "mental" | "spiritual";
export type EducationCategoryId = "all" | ArticleCategoryId;

export type EducationArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategoryId;
  readMinutes: number;
  progress: number;
  coverImage?: string;
  content: string[];
  keyPoints: string[];
};

export type ArticleCategory = {
  id: ArticleCategoryId;
  label: string;
  icon: IconData;
  badgeClassName: string;
  placeholderClassName: string;
};

export const articleCategories: Record<ArticleCategoryId, ArticleCategory> = {
  physical: {
    id: "physical",
    label: "بعد جسمی",
    icon: BodyPartMuscleIcon,
    badgeClassName: "bg-success-soft text-success",
    placeholderClassName:
      "from-success-soft via-success/10 to-success/35 text-success",
  },
  social: {
    id: "social",
    label: "بعد اجتماعی",
    icon: UserGroupIcon,
    badgeClassName: "bg-primary-soft text-primary-800",
    placeholderClassName:
      "from-primary-50 via-primary-100 to-primary-300/80 text-primary-600",
  },
  mental: {
    id: "mental",
    label: "بعد روانی",
    icon: BrainIcon,
    badgeClassName: "bg-purple-soft text-purple",
    placeholderClassName:
      "from-purple-soft via-purple/10 to-purple/35 text-purple",
  },
  spiritual: {
    id: "spiritual",
    label: "بعد معنوی",
    icon: FlowerIcon,
    badgeClassName: "bg-info-soft text-info",
    placeholderClassName: "from-info-soft via-info/15 to-info/40 text-info",
  },
};

export const allCategoryPresentation: {
  id: EducationCategoryId;
  label: string;
  icon: IconData;
} = {
  id: "all",
  label: "همه مقالات",
  icon: HeartCheckIcon,
};

export function categoryPresentation(categoryId: string) {
  return categoryId in articleCategories
    ? articleCategories[categoryId as ArticleCategoryId]
    : undefined;
}

export const studyTip =
  "با مطالعه این مقالات، قدمی بزرگ در مسیر سلامت و زندگی بهتر بردارید.";
