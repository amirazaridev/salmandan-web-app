"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, CalendarCheckIcon } from "@hugeicons/core-free-icons";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import {
  buildDayRange,
  dayKeyInTehran,
  formatJalaliLong,
} from "@/shared/lib/date";
import {
  buildCategories,
  type Reminder,
} from "@/features/reminders/domain/reminders";
import type { CategorySummary } from "@/shared/types/category";
import { REMINDER_MESSAGES } from "@/shared/constants/messages";
import { formatTimeValue } from "@/shared/lib/time";
import {
  CategoryFilters,
  type FilterValue,
} from "@/features/reminders/components/category-filters";
import { ReminderCard } from "@/features/reminders/components/reminder-card";
import { ProgressCard } from "@/features/reminders/components/progress-card";
import { ReminderDatePicker } from "@/features/reminders/components/reminder-date-picker";
import {
  ReminderForm,
  type ReminderFormPayload,
} from "@/features/reminders/components/reminder-form";
import {
  createReminderAction,
  deleteReminderAction,
  getRemindersForDateAction,
  updateReminderAction,
} from "@/features/reminders/actions/reminders";

const PAST_DAYS = 30;
const FUTURE_DAYS = 60;

type RemindersPlannerProps = {
  todayKey: string;
  apiCategories: CategorySummary[];
  initialItems: Reminder[];
};

type DrawerState =
  | { mode: "create"; dayKey: string }
  | { mode: "edit"; dayKey: string; reminder: Reminder };

function byTime(a: Reminder, b: Reminder): number {
  return a.time.localeCompare(b.time);
}

export function RemindersPlanner({
  todayKey: initialTodayKey,
  apiCategories,
  initialItems,
}: RemindersPlannerProps) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [itemsByDay, setItemsByDay] = useState<Record<string, Reminder[]>>(
    () => ({ [initialTodayKey]: initialItems }),
  );
  const [loadedDays, setLoadedDays] = useState<Set<string>>(
    () => new Set([initialTodayKey]),
  );
  const [todayKey, setTodayKey] = useState(initialTodayKey);
  const [selectedDayKey, setSelectedDayKey] = useState(initialTodayKey);
  const [drawer, setDrawer] = useState<DrawerState | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const categories = useMemo(
    () => buildCategories(apiCategories),
    [apiCategories],
  );

  const handleActionFailure = useCallback(
    (result: { message: string; unauthorized?: boolean }) => {
      if (result.unauthorized) {
        router.replace("/login");
        return;
      }

      toast.error(result.message);
    },
    [router],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      const key = dayKeyInTehran();
      if (key === todayKey) return;

      setTodayKey(key);
      setSelectedDayKey(key);
    }, 60_000);

    return () => window.clearInterval(timer);
  }, [todayKey]);

  const loadDay = useCallback(
    (dayKey: string) => {
      if (loadedDays.has(dayKey)) return;

      startTransition(async () => {
        const result = await getRemindersForDateAction(dayKey);
        if (!result.ok) {
          handleActionFailure(result);
          return;
        }

        setItemsByDay((previous) => ({ ...previous, [dayKey]: result.data }));
        setLoadedDays((previous) => new Set(previous).add(dayKey));
      });
    },
    [loadedDays, handleActionFailure],
  );

  useEffect(() => {
    loadDay(selectedDayKey);
  }, [selectedDayKey, loadDay]);

  const days = useMemo(
    () => buildDayRange(todayKey, PAST_DAYS, FUTURE_DAYS),
    [todayKey],
  );

  const isTodaySelected = selectedDayKey === todayKey;
  const dayReminders = itemsByDay[selectedDayKey] ?? [];

  const counts: Record<FilterValue, number> = {
    all: dayReminders.length,
    ...Object.fromEntries(
      categories.map((category) => [
        category.id,
        dayReminders.filter((item) => item.category === category.id).length,
      ]),
    ),
  };

  const visibleReminders =
    activeCategory === "all"
      ? dayReminders
      : dayReminders.filter((item) => item.category === activeCategory);

  const doneCount = dayReminders.filter((item) => item.done).length;

  const openCreateDrawer = () =>
    setDrawer({ mode: "create", dayKey: selectedDayKey });

  const handleToggle = (reminder: Reminder) => {
    const dayKey = selectedDayKey;
    const nextDone = !reminder.done;

    setItemsByDay((previous) => ({
      ...previous,
      [dayKey]: (previous[dayKey] ?? []).map((entry) =>
        entry.id === reminder.id ? { ...entry, done: nextDone } : entry,
      ),
    }));

    startTransition(async () => {
      const result = await updateReminderAction(reminder.id, {
        done: nextDone,
      });

      if (!result.ok) {
        setItemsByDay((previous) => ({
          ...previous,
          [dayKey]: (previous[dayKey] ?? []).map((entry) =>
            entry.id === reminder.id ? reminder : entry,
          ),
        }));
        handleActionFailure(result);
        return;
      }

      setItemsByDay((previous) => ({
        ...previous,
        [dayKey]: (previous[dayKey] ?? []).map((entry) =>
          entry.id === result.data.id ? result.data : entry,
        ),
      }));
    });
  };

  const handleSubmit = (payload: ReminderFormPayload) => {
    if (!drawer) return;

    const { dayKey } = drawer;
    const time = formatTimeValue(payload.hour, payload.minute);
    const previous = drawer.mode === "edit" ? drawer.reminder : null;

    if (previous) {
      setItemsByDay((current) => ({
        ...current,
        [dayKey]: (current[dayKey] ?? []).map((entry) =>
          entry.id === previous.id
            ? {
                ...entry,
                category: payload.category,
                title: payload.title,
                description: payload.description,
                time,
              }
            : entry,
        ),
      }));
    }

    setDrawer(null);

    startTransition(async () => {
      const result = previous
        ? await updateReminderAction(previous.id, {
            category: payload.category,
            title: payload.title,
            description: payload.description,
            time,
          })
        : await createReminderAction({
            category: payload.category,
            title: payload.title,
            description: payload.description,
            date: dayKey,
            time,
          });

      if (!result.ok) {
        if (previous) {
          setItemsByDay((current) => ({
            ...current,
            [dayKey]: (current[dayKey] ?? []).map((entry) =>
              entry.id === previous.id ? previous : entry,
            ),
          }));
        }
        handleActionFailure(result);
        return;
      }

      setItemsByDay((current) => {
        const list = current[dayKey] ?? [];
        const exists = list.some((entry) => entry.id === result.data.id);
        const next = exists
          ? list.map((entry) =>
              entry.id === result.data.id ? result.data : entry,
            )
          : [...list, result.data];

        return { ...current, [dayKey]: next.sort(byTime) };
      });
      toast.success(
        previous ? REMINDER_MESSAGES.updated : REMINDER_MESSAGES.created,
      );
    });
  };

  const handleDelete = (dayKey: string, reminder: Reminder) => {
    setItemsByDay((previous) => ({
      ...previous,
      [dayKey]: (previous[dayKey] ?? []).filter(
        (entry) => entry.id !== reminder.id,
      ),
    }));

    startTransition(async () => {
      const result = await deleteReminderAction(reminder.id);

      if (!result.ok) {
        setItemsByDay((previous) => ({
          ...previous,
          [dayKey]: [...(previous[dayKey] ?? []), reminder].sort(byTime),
        }));
        handleActionFailure(result);
        return;
      }

      toast.success(REMINDER_MESSAGES.deleted);
    });
  };

  const emptyTitle =
    activeCategory === "all"
      ? "برنامه‌ای برای این روز ثبت نشده"
      : "برنامه‌ای در این دسته نیست";
  const emptyDescription =
    activeCategory === "all"
      ? "با دکمه افزودن برنامه، اولین برنامه این روز را ثبت کنید."
      : "دسته دیگری را انتخاب کنید یا یک برنامه جدید اضافه کنید.";
  const emptyAction =
    activeCategory === "all"
      ? openCreateDrawer
      : () => setActiveCategory("all");
  const emptyActionLabel =
    activeCategory === "all" ? "افزودن برنامه" : "نمایش همه برنامه‌ها";

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
      <div className="text-center lg:col-span-12">
        <div className="grid grid-cols-3 items-center">
          <div className="flex justify-start ps-5">
            <Button
              type="button"
              variant="primary"
              size="lg"
              className="p-3"
              onClick={openCreateDrawer}
            >
              <HugeiconsIcon
                icon={Add01Icon}
                className="size-4.5 sm:size-6"
                strokeWidth={2.2}
              />
            </Button>
          </div>

          {/* ستون وسط: عنوان */}
          <h1 className="text-foreground-strong text-center text-xl font-bold lg:text-3xl">
            {isTodaySelected ? (
              "برنامه های امروز"
            ) : (
              <span suppressHydrationWarning>
                {formatJalaliLong(selectedDayKey)}
              </span>
            )}
            {isTodaySelected ? null : (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="بازگشت به امروز"
                onClick={() => setSelectedDayKey(todayKey)}
              >
                <HugeiconsIcon
                  icon={CalendarCheckIcon}
                  className="text-primary-600 size-5"
                  strokeWidth={1.7}
                />
              </Button>
            )}
          </h1>
        </div>
        <p className="text-subtle-foreground mt-1 text-xs lg:text-sm">
          سلامت شما، اولویت ماست
        </p>
      </div>

      <div className="lg:col-span-12">
        <ReminderDatePicker
          days={days}
          todayKey={todayKey}
          selectedDayKey={selectedDayKey}
          onSelect={setSelectedDayKey}
        />
      </div>

      <div className="lg:col-span-12">
        <ProgressCard
          done={doneCount}
          total={dayReminders.length}
          title={isTodaySelected ? "پیشرفت امروز" : "پیشرفت این روز"}
        />
      </div>

      <div className="lg:col-span-12">
        <CategoryFilters
          categories={categories}
          active={activeCategory}
          counts={counts}
          onChange={setActiveCategory}
        />
      </div>

      {visibleReminders.length > 0 ? (
        <>
          <div className="flex flex-col gap-3 lg:col-span-12">
            {visibleReminders.map((reminder) => {
              const category = categories.find(
                (item) => item.id === reminder.category,
              );

              if (!category) return null;

              return (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  category={category}
                  pending={isPending}
                  onToggle={() => handleToggle(reminder)}
                  onEdit={() =>
                    setDrawer({
                      mode: "edit",
                      dayKey: selectedDayKey,
                      reminder,
                    })
                  }
                  onDelete={() => handleDelete(selectedDayKey, reminder)}
                />
              );
            })}
          </div>
        </>
      ) : (
        <GlassCard
          glass="soft"
          className="flex flex-col items-center gap-2 px-4 py-10 text-center lg:col-span-12"
        >
          <span className="bg-primary-100/70 text-primary-600 flex size-12 items-center justify-center rounded-full">
            <HugeiconsIcon
              icon={activeCategory === "all" ? Add01Icon : CalendarCheckIcon}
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
            className="mt-2 h-9 gap-1.5 text-xs"
            onClick={emptyAction}
          >
            {activeCategory === "all" ? (
              <HugeiconsIcon
                icon={Add01Icon}
                className="size-4"
                strokeWidth={2.2}
              />
            ) : null}
            {emptyActionLabel}
          </Button>
        </GlassCard>
      )}

      <ReminderForm
        categories={categories}
        open={drawer !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setDrawer(null);
        }}
        dayKey={drawer?.dayKey ?? selectedDayKey}
        reminder={drawer?.mode === "edit" ? drawer.reminder : null}
        onSubmit={handleSubmit}
      />
    </main>
  );
}
