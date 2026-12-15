"use client";

import { useMemo } from "react";
import { HugeiconsIcon } from "@hugeicons/react";

import { REMINDER_COPY } from "@/shared/constants/messages";
import { cn } from "@/shared/lib/utils";
import type { Category } from "@/features/reminders/domain/reminders";
import type { CategoryFilter } from "@/features/reminders/domain/reminder-selectors";

type FilterOption = {
  value: CategoryFilter;
  label: string;
  category: Category | null;
};

type CategoryFiltersProps = {
  categories: Category[];
  active: CategoryFilter;
  counts: Record<CategoryFilter, number> | null;
  onChange: (value: CategoryFilter) => void;
};

export function CategoryFilters({
  categories,
  active,
  counts,
  onChange,
}: CategoryFiltersProps) {
  const options = useMemo<FilterOption[]>(
    () => [
      { value: "all", label: REMINDER_COPY.allCategories, category: null },
      ...categories.map((category) => ({
        value: category.id,
        label: category.label,
        category,
      })),
    ],
    [categories],
  );

  return (
    <div
      role="group"
      aria-label={REMINDER_COPY.categoryFiltersLabel}
      aria-busy={counts === null || undefined}
      className="flex scrollbar-none gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden"
    >
      {options.map((option) => {
        const selected = active === option.value;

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
            {option.category ? (
              <HugeiconsIcon
                icon={option.category.icon}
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
              {counts === null ? "…" : (counts[option.value] ?? 0)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
