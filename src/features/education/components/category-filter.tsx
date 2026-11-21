"use client";

import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/shared/lib/utils";
import {
  educationCategories,
  type EducationCategoryId,
} from "@/features/education/data/education-data";

type CategoryFilterProps = {
  value: EducationCategoryId;
  onChange: (value: EducationCategoryId) => void;
};

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="دسته‌بندی مقالات آموزشی"
      className="flex flex-wrap justify-center gap-2"
    >
      {educationCategories.map((category) => {
        const isActive = category.id === value;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
            className={cn(
              "rounded-pill focus-visible:ring-primary-400/70 xs:h-10 xs:px-3 xs:text-[0.72rem] flex h-9 items-center gap-1.5 border px-2.5 text-[0.68rem] font-bold shadow-xs transition-all duration-300 outline-none focus-visible:ring-2 active:scale-95",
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
