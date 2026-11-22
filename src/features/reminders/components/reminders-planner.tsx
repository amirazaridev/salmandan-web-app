"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CalendarCheckIcon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import {
  addDays,
  categories,
  formatPersianDate,
  type CategoryId,
  type Reminder,
} from "@/features/reminders/data/reminders";
import { toggleMedicationAction } from "@/features/reminders/actions/toggle-medication";
import type { TodayMedications } from "@/features/reminders/lib/api";
import {
  CategoryFilters,
  type FilterValue,
} from "@/features/reminders/components/category-filters";
import { ReminderCard } from "@/features/reminders/components/reminder-card";
import { ProgressCard } from "@/features/reminders/components/progress-card";

type RemindersPlannerProps = {
  initial: TodayMedications | null;
};

export function RemindersPlanner({ initial }: RemindersPlannerProps) {
  const [today] = useState(() => new Date());
  const [dayOffset, setDayOffset] = useState(0);
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [items, setItems] = useState<Reminder[]>(() => initial?.items ?? []);
  const [pendingIds, setPendingIds] = useState<Set<string>>(() => new Set());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(initial?.items ?? []);
    }, 0);
    return () => clearTimeout(timer);
  }, [initial]);

  const displayDate = addDays(today, dayOffset);
  const isToday = dayOffset === 0;
  const dayReminders = isToday ? items : [];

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

  const doneCount = dayReminders.filter((item) => item.done).length;

  const handleToggle = async (item: Reminder) => {
    if (pendingIds.has(item.id)) return;

    const nextDone = !item.done;
    setError(null);
    setItems((previous) =>
      previous.map((entry) =>
        entry.id === item.id ? { ...entry, done: nextDone } : entry,
      ),
    );
    setPendingIds((previous) => new Set(previous).add(item.id));

    try {
      const result = await toggleMedicationAction(item.takeId, nextDone);

      if (!result.ok) {
        setItems((previous) =>
          previous.map((entry) =>
            entry.id === item.id ? { ...entry, done: item.done } : entry,
          ),
        );
        setError(result.message ?? "ذخیره وضعیت با خطا مواجه شد.");
      }
    } catch {
      setItems((previous) =>
        previous.map((entry) =>
          entry.id === item.id ? { ...entry, done: item.done } : entry,
        ),
      );
      setError("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    } finally {
      setPendingIds((previous) => {
        const updated = new Set(previous);
        updated.delete(item.id);
        return updated;
      });
    }
  };

  const emptyTitle = isToday
    ? "یادآوریای در این دسته نیست"
    : "برنامهای برای این روز ثبت نشده";
  const emptyDescription = isToday
    ? "دسته دیگری را انتخاب کنید تا یادآوریهایش را ببینید."
    : "با فلشها تاریخ دیگری را انتخاب کنید یا به امروز برگردید.";

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
      <div className="text-center lg:col-span-12">
        <h1 className="text-foreground-strong text-2xl font-bold lg:text-3xl">
          برنامه های امروز
        </h1>
        <p className="text-subtle-foreground mt-1 text-xs lg:text-sm">
          سلامت شما، اولویت ماست
        </p>
      </div>

      {error ? (
        <GlassCard
          glass="soft"
          className="border-danger/30 bg-danger-soft/70 text-danger rounded-2xl px-4 py-3 text-center text-xs font-semibold lg:col-span-12"
          role="alert"
        >
          {error}
        </GlassCard>
      ) : null}

      {!initial ? (
        <GlassCard
          glass="soft"
          className="flex flex-col items-center gap-3 px-4 py-10 text-center lg:col-span-12"
        >
          <h2 className="text-foreground-strong text-sm font-bold">
            دریافت برنامه امروز با خطا مواجه شد
          </h2>
          <p className="text-subtle-foreground text-xs leading-relaxed">
            لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="mt-1 h-9 gap-1.5 text-xs"
            onClick={() => window.location.reload()}
          >
            <HugeiconsIcon icon={RefreshIcon} className="size-4" strokeWidth={2} />
            تلاش مجدد
          </Button>
        </GlassCard>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2 rounded-pill border border-white/70 bg-white/65 px-2 py-2 shadow-sm backdrop-blur-xl lg:col-span-12 lg:mx-auto lg:w-full lg:max-w-2xl">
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

          <div className="lg:col-span-12">
            <CategoryFilters
              active={activeCategory}
              counts={counts}
              onChange={setActiveCategory}
            />
          </div>

          {visibleReminders.length > 0 ? (
            <>
              <div className="flex flex-col gap-3 lg:col-span-8">
                {visibleReminders.map((reminder) => {
                  const category = categories.find(
                    (item) => item.id === (reminder.category as CategoryId),
                  );

                  if (!category) return null;

                  return (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      category={category}
                      pending={pendingIds.has(reminder.id)}
                      onToggle={() => handleToggle(reminder)}
                    />
                  );
                })}
              </div>

              {isToday ? (
                <div className="lg:col-span-4">
                  <ProgressCard done={doneCount} total={dayReminders.length} />
                </div>
              ) : null}
            </>
          ) : (
            <GlassCard
              glass="soft"
              className="flex flex-col items-center gap-2 px-4 py-10 text-center lg:col-span-12"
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
        </>
      )}
    </main>
  );
}
