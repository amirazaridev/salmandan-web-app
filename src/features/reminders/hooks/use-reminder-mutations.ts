"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

import {
  createReminderSeriesAction,
  deleteReminderAction,
  updateReminderAction,
} from "@/features/reminders/actions/reminders";
import {
  removeReminder,
  replaceReminder,
  setReminderDone,
  upsertReminder,
} from "@/features/reminders/domain/reminder-day";
import { REMINDER_RANGE_DAYS } from "@/features/reminders/domain/reminder-range";
import type {
  ReminderFormPayload,
  ReminderSeriesItem,
} from "@/features/reminders/domain/types";
import {
  COMMON_MESSAGES,
  REMINDER_MESSAGES,
} from "@/shared/constants/messages";
import type { ActionFailure } from "@/shared/hooks/use-action-failure";
import { formatTimeValue, periodFromTime } from "@/shared/lib/time";
import type { Reminder } from "@/shared/types/reminder";

type UseReminderMutationsOptions = {
  setDayItems: (
    dayKey: string,
    update: (items: Reminder[]) => Reminder[],
  ) => void;
  mergeReminders: (entries: ReminderSeriesItem[]) => void;
  onFailure: (failure: ActionFailure) => void;
};

export function useReminderMutations({
  setDayItems,
  mergeReminders,
  onFailure,
}: UseReminderMutationsOptions) {
  const [pendingId, setPendingId] = useState<string | null>(null);

  const clearPending = useCallback((id: string) => {
    setPendingId((current) => (current === id ? null : current));
  }, []);

  const toggle = useCallback(
    async (dayKey: string, reminder: Reminder) => {
      const nextDone = !reminder.done;

      setPendingId(reminder.id);
      setDayItems(dayKey, (items) =>
        setReminderDone(items, reminder.id, nextDone),
      );

      try {
        const result = await updateReminderAction(reminder.id, {
          done: nextDone,
        });

        if (!result.ok) {
          setDayItems(dayKey, (items) => replaceReminder(items, reminder));
          onFailure(result);
          return;
        }

        setDayItems(dayKey, (items) => replaceReminder(items, result.data));
      } catch {
        setDayItems(dayKey, (items) => replaceReminder(items, reminder));
        onFailure({ message: COMMON_MESSAGES.unexpectedError });
      } finally {
        clearPending(reminder.id);
      }
    },
    [clearPending, onFailure, setDayItems],
  );

  const save = useCallback(
    async (
      dayKey: string,
      payload: ReminderFormPayload,
      previous: Reminder | null,
    ): Promise<boolean> => {
      const time = formatTimeValue(payload.hour, payload.minute);

      if (!previous) {
        try {
          const result = await createReminderSeriesAction({
            category: payload.category,
            title: payload.title,
            description: payload.description,
            date: dayKey,
            time,
            days: REMINDER_RANGE_DAYS[payload.range],
          });

          if (!result.ok) {
            onFailure(result);
            return false;
          }

          mergeReminders(result.data);
          toast.success(REMINDER_MESSAGES.created);
          return true;
        } catch {
          onFailure({ message: COMMON_MESSAGES.unexpectedError });
          return false;
        }
      }

      const optimistic: Reminder = {
        ...previous,
        category: payload.category,
        title: payload.title,
        description: payload.description,
        time,
        period: periodFromTime(time),
      };

      setPendingId(optimistic.id);
      setDayItems(dayKey, (items) => replaceReminder(items, optimistic));

      try {
        const result = await updateReminderAction(previous.id, {
          category: payload.category,
          title: payload.title,
          description: payload.description,
          time,
        });

        if (!result.ok) {
          setDayItems(dayKey, (items) => replaceReminder(items, previous));
          onFailure(result);
          return false;
        }

        setDayItems(dayKey, (items) => replaceReminder(items, result.data));
        toast.success(REMINDER_MESSAGES.updated);
        return true;
      } catch {
        setDayItems(dayKey, (items) => replaceReminder(items, previous));
        onFailure({ message: COMMON_MESSAGES.unexpectedError });
        return false;
      } finally {
        clearPending(optimistic.id);
      }
    },
    [clearPending, mergeReminders, onFailure, setDayItems],
  );

  const remove = useCallback(
    async (dayKey: string, reminder: Reminder) => {
      setPendingId(reminder.id);
      setDayItems(dayKey, (items) => removeReminder(items, reminder.id));

      try {
        const result = await deleteReminderAction(reminder.id);

        if (!result.ok) {
          setDayItems(dayKey, (items) => upsertReminder(items, reminder));
          onFailure(result);
          return;
        }

        toast.success(REMINDER_MESSAGES.deleted);
      } catch {
        setDayItems(dayKey, (items) => upsertReminder(items, reminder));
        onFailure({ message: COMMON_MESSAGES.unexpectedError });
      } finally {
        clearPending(reminder.id);
      }
    },
    [clearPending, onFailure, setDayItems],
  );

  return { pendingId, toggle, save, remove };
}
