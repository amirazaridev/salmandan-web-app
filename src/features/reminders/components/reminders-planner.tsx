"use client";

import { useEffect, useMemo, useState } from "react";

import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { useActionFailure } from "@/shared/hooks/use-action-failure";
import { buildDayRange } from "@/shared/lib/date";
import type { CategorySummary } from "@/shared/types/category";
import type { Reminder } from "@/shared/types/reminder";
import { buildCategories } from "@/features/reminders/domain/reminders";
import {
  buildCategoryIndex,
  countDone,
  countRemindersByCategory,
  filterRemindersByCategory,
  type CategoryFilter,
} from "@/features/reminders/domain/reminder-selectors";
import type { ReminderFormPayload } from "@/features/reminders/domain/types";
import { useReminderDays } from "@/features/reminders/hooks/use-reminder-days";
import { useReminderMutations } from "@/features/reminders/hooks/use-reminder-mutations";
import { useTodayKey } from "@/features/reminders/hooks/use-today-key";

import { CategoryFilters } from "./category-filters";
import { ProgressCard } from "./progress-card";
import { ReminderDatePicker } from "./reminder-date-picker";
import { ReminderForm } from "./reminder-form";
import { RemindersEmptyState } from "./reminders-empty-state";
import { RemindersListSkeleton } from "./reminders-list-skeleton";
import { RemindersHeader } from "./reminders-header";
import { RemindersLayout, RemindersSection } from "./reminders-layout";
import { RemindersList } from "./reminders-list";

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

type PendingDelete = {
  dayKey: string;
  reminder: Reminder;
};

export function RemindersPlanner({
  todayKey: initialTodayKey,
  apiCategories,
  initialItems,
}: RemindersPlannerProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<DrawerState | null>(null);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(
    null,
  );

  const todayKey = useTodayKey(initialTodayKey);
  const activeDayKey = selectedDayKey ?? todayKey;
  const onFailure = useActionFailure();

  const { itemsByDay, setDayItems, mergeReminders, loadDay, isDayPending } =
    useReminderDays({
      initialDayKey: initialTodayKey,
      initialItems,
      onFailure,
    });

  const { pendingId, toggle, save, remove } = useReminderMutations({
    setDayItems,
    mergeReminders,
    onFailure,
  });

  const categories = useMemo(
    () => buildCategories(apiCategories),
    [apiCategories],
  );
  const categoryIndex = useMemo(
    () => buildCategoryIndex(categories),
    [categories],
  );
  const days = useMemo(
    () => buildDayRange(todayKey, PAST_DAYS, FUTURE_DAYS),
    [todayKey],
  );

  useEffect(() => {
    loadDay(activeDayKey);
  }, [activeDayKey, loadDay]);

  const dayReminders = useMemo(
    () => itemsByDay[activeDayKey] ?? [],
    [itemsByDay, activeDayKey],
  );
  const isTodaySelected = activeDayKey === todayKey;
  const canAdd = activeDayKey >= todayKey;
  const isDayLoading = isDayPending(activeDayKey);

  const counts = useMemo<Record<CategoryFilter, number>>(
    () => ({
      all: dayReminders.length,
      ...countRemindersByCategory(dayReminders),
    }),
    [dayReminders],
  );

  const visibleReminders = useMemo(
    () => filterRemindersByCategory(dayReminders, activeCategory),
    [dayReminders, activeCategory],
  );

  const doneCount = useMemo(() => countDone(dayReminders), [dayReminders]);

  const openCreateDrawer = () => {
    if (!canAdd) return;

    setDrawer({ mode: "create", dayKey: activeDayKey });
  };

  const handleSubmit = async (payload: ReminderFormPayload) => {
    if (!drawer) return;

    const { dayKey } = drawer;
    const previous = drawer.mode === "edit" ? drawer.reminder : null;
    const saved = await save(dayKey, payload, previous);

    if (saved) setDrawer(null);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;

    await remove(pendingDelete.dayKey, pendingDelete.reminder);
    setPendingDelete(null);
  };

  return (
    <RemindersLayout>
      <RemindersSection>
        <RemindersHeader
          isTodaySelected={isTodaySelected}
          selectedDayKey={activeDayKey}
          canAdd={canAdd}
          onAdd={openCreateDrawer}
          onBackToToday={() => setSelectedDayKey(null)}
        />
      </RemindersSection>

      <RemindersSection>
        <ReminderDatePicker
          days={days}
          todayKey={todayKey}
          selectedDayKey={activeDayKey}
          onSelect={(dayKey) => setSelectedDayKey(dayKey)}
        />
      </RemindersSection>

      <RemindersSection>
        <ProgressCard
          done={doneCount}
          total={dayReminders.length}
          loading={isDayLoading}
          title={
            isTodaySelected
              ? REMINDER_COPY.progressToday
              : REMINDER_COPY.progressDay
          }
        />
      </RemindersSection>

      <RemindersSection>
        <CategoryFilters
          categories={categories}
          active={activeCategory}
          counts={isDayLoading ? null : counts}
          onChange={setActiveCategory}
        />
      </RemindersSection>

      <RemindersSection>
        {isDayLoading ? (
          <RemindersListSkeleton />
        ) : visibleReminders.length > 0 ? (
          <RemindersList
            reminders={visibleReminders}
            categoryIndex={categoryIndex}
            pendingId={pendingId}
            onToggle={(reminder) => toggle(activeDayKey, reminder)}
            onEdit={(reminder) =>
              setDrawer({ mode: "edit", dayKey: activeDayKey, reminder })
            }
            onDelete={(reminder) =>
              setPendingDelete({ dayKey: activeDayKey, reminder })
            }
          />
        ) : (
          <RemindersEmptyState
            filtered={activeCategory !== "all"}
            canAdd={canAdd}
            onAdd={openCreateDrawer}
            onShowAll={() => setActiveCategory("all")}
          />
        )}
      </RemindersSection>

      <ReminderForm
        categories={categories}
        open={drawer !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setDrawer(null);
        }}
        dayKey={drawer?.dayKey ?? activeDayKey}
        todayKey={todayKey}
        reminder={drawer?.mode === "edit" ? drawer.reminder : null}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={pendingDelete !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setPendingDelete(null);
        }}
        title={REMINDER_COPY.deleteConfirmTitle}
        description={
          pendingDelete
            ? REMINDER_COPY.deleteConfirmDescription(
                pendingDelete.reminder.title,
              )
            : undefined
        }
        confirmLabel={REMINDER_COPY.deleteConfirmAction}
        cancelLabel={REMINDER_COPY.cancel}
        destructive
        pending={
          pendingDelete !== null && pendingId === pendingDelete.reminder.id
        }
        onConfirm={handleConfirmDelete}
      />
    </RemindersLayout>
  );
}
