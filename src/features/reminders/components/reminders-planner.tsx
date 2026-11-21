"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CalendarCheckIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { HomeHeader } from "@/features/overview/components/home-header";
import {
  addDays,
  categories,
  formatPersianDate,
  reminders,
  type CategoryId,
} from "@/features/reminders/data/reminders";
import {
  CategoryFilters,
  type FilterValue,
} from "@/features/reminders/components/category-filters";
import { ReminderCard } from "@/features/reminders/components/reminder-card";
import { ProgressCard } from "@/features/reminders/components/progress-card";

export function RemindersPlanner() {
  const [today] = useState(() => new Date());
  const [dayOffset, setDayOffset] = useState(0);
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(reminders.map((reminder) => [reminder.id, reminder.done])),
  );

  const displayDate = addDays(today, dayOffset);
  const isToday = dayOffset === 0;
  const dayReminders = isToday ? reminders : [];

  const counts: Record<FilterValue, number> = {
    all: dayReminders.length,
    pill: dayReminders.filter((item) => item.category === "pill").length,
    activity: dayReminders.filter((item) => item.category === "activity").length,
    nutrition: dayReminders.filter((item) => item.category === "nutrition")
      .length,
  };

  const visibleReminders =
    activeCategory === "all"
      ? dayReminders
      : dayReminders.filter((item) => item.category === activeCategory);

  const doneCount = dayReminders.filter((item) => completed[item.id]).length;

  const handleToggle = (id: string) => {
    setCompleted((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  const emptyTitle = isToday
    ? "یادآوریای در این دسته نیست"
    : "برنامهای برای این روز ثبت نشده";
  const emptyDescription = isToday
    ? "دسته دیگری را انتخاب کنید تا یادآوریهایش را ببینید."
    : "با فلشها تاریخ دیگری را انتخاب کنید یا به امروز برگردید.";

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5">
      <HomeHeader />

      <div className="text-center">
        <h1 className="text-foreground-strong text-2xl font-bold">
          برنامه های امروز
        </h1>
        <p className="text-subtle-foreground mt-1 text-xs">
          سلامت شما، اولویت ماست
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-pill border border-white/70 bg-white/65 px-2 py-2 shadow-sm backdrop-blur-xl">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="روز قبل"
          onClick={() => setDayOffset((offset) => offset - 1)}
        >
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            className="text-primary-700 size-5"
            strokeWidth={2}
          />
        </Button>

        <div className="flex items-center gap-1.5">
          <span
            suppressHydrationWarning
            className="text-foreground-strong text-center text-sm font-bold sm:text-base"
          >
            {formatPersianDate(displayDate)}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="بازگشت به امروز"
            onClick={() => setDayOffset(0)}
          >
            <HugeiconsIcon
              icon={CalendarCheckIcon}
              className="text-primary-600 size-4.5"
              strokeWidth={1.9}
            />
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="روز بعد"
          onClick={() => setDayOffset((offset) => offset + 1)}
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            className="text-primary-700 size-5"
            strokeWidth={2}
          />
        </Button>
      </div>

      <CategoryFilters
        active={activeCategory}
        counts={counts}
        onChange={setActiveCategory}
      />

      {visibleReminders.length > 0 ? (
        <div className="flex flex-col gap-3">
          {visibleReminders.map((reminder) => {
            const category = categories.find(
              (item) => item.id === (reminder.category as CategoryId),
            );

            if (!category) return null;

            return (
              <ReminderCard
                key={reminder.id}
                reminder={{ ...reminder, done: Boolean(completed[reminder.id]) }}
                category={category}
                onToggle={() => handleToggle(reminder.id)}
              />
            );
          })}

          {isToday ? (
            <ProgressCard done={doneCount} total={dayReminders.length} />
          ) : null}
        </div>
      ) : (
        <GlassCard
          glass="soft"
          className="flex flex-col items-center gap-2 px-4 py-10 text-center"
        >
          <span className="bg-primary-100/70 text-primary-600 flex size-12 items-center justify-center rounded-full">
            <HugeiconsIcon
              icon={CalendarCheckIcon}
              className="size-6"
              strokeWidth={1.7}
            />
          </span>
          <h2 className="text-foreground-strong text-sm font-bold">
            {emptyTitle}
          </h2>
          <p className="text-subtle-foreground text-xs leading-relaxed">
            {emptyDescription}
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="mt-2 h-8 text-xs"
            onClick={() => {
              setDayOffset(0);
              setActiveCategory("all");
            }}
          >
            بازگشت به امروز
          </Button>
        </GlassCard>
      )}
    </main>
  );
}
