"use client";

import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/shared/lib/utils";
import {
  allCategoryPresentation,
  categoryPresentation,
  type EducationCategoryId,
} from "@/features/education/data/education-data";
import type { ApiCategory } from "@/features/education/lib/api";

type CategoryFilterProps = {
  categories: ApiCategory[];
  value: EducationCategoryId;
  onChange: (value: EducationCategoryId) => void;
};

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  const items = [
    allCategoryPresentation,
    ...categories.map((category) => ({
      id: category.id as EducationCategoryId,
      label: category.label,
      icon: categoryPresentation(category.id)?.icon ?? allCategoryPresentation.icon,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="دسته بندی مقالات آموزشی"
      className="flex flex-wrap justify-center gap-2"
    >
      {items.map((category) => {
        const isActive = category.id === value;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
            className={cn(
              "rounded-pill focus-visible:ring-primary-400/70 flex h-10 items-center gap-1.5 border px-3 text-xs font-bold shadow-xs transition-all duration-300 outline-none focus-visible:ring-2 active:scale-95 sm:h-11 sm:px-4 sm:text-sm",
              isActive
                ? "border-primary-700 from-primary-500 to-primary-700 shadow-primary bg-linear-to-b text-white"
                : "text-primary-800 border-white/70 bg-white/55 backdrop-blur-sm hover:bg-white/80",
            )}
          >
            <HugeiconsIcon
              icon={category.icon}
              className="size-4"
              strokeWidth={isActive ? 2.4 : 1.9}
            />
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
