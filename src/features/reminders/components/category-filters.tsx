"use client";

import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/shared/lib/utils";
import type {
  Category,
  CategoryId,
} from "@/features/reminders/domain/reminders";

export type FilterValue = CategoryId | "all";

type CategoryFiltersProps = {
  categories: Category[];
  active: FilterValue;
  counts: Record<FilterValue, number>;
  onChange: (value: FilterValue) => void;
};

export function CategoryFilters({
  categories,
  active,
  counts,
  onChange,
}: CategoryFiltersProps) {
  const options: { value: FilterValue; label: string; icon?: null }[] = [
    { value: "all", label: "همه" },
    ...categories.map((category) => ({
      value: category.id,
      label: category.label,
      icon: null,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="فیلتر دستههای برنامه"
      className="flex scrollbar-none gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden"
    >
      {options.map((option) => {
        const selected = active === option.value;
        const category = categories.find((item) => item.id === option.value);

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-pill flex shrink-0 items-center gap-1.5 border px-3 py-2 text-xs font-semibold transition-all duration-300 active:scale-95",
              selected
                ? "border-primary-600 bg-primary-600 shadow-primary text-white"
                : "text-primary-700 border-white/70 bg-white/65 hover:bg-white/90",
            )}
          >
            {category ? (
              <HugeiconsIcon
                icon={category.icon}
                className="size-4"
                strokeWidth={1.8}
              />
            ) : null}
            {option.label}
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full text-xs font-bold",
                selected
                  ? "bg-white/25 text-white"
                  : "bg-primary-100/80 text-primary-700",
              )}
            >
              {counts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
