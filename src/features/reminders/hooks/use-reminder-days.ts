"use client";

import { useCallback, useRef, useState } from "react";

import { getRemindersForDateAction } from "@/features/reminders/actions/reminders";
import {
  upsertReminder,
  withDayItems,
  type RemindersByDay,
} from "@/features/reminders/domain/reminder-day";
import type { ReminderSeriesItem } from "@/features/reminders/domain/types";
import { COMMON_MESSAGES } from "@/shared/constants/messages";
import type { ActionFailure } from "@/shared/hooks/use-action-failure";
import type { Reminder } from "@/shared/types/reminder";

type UseReminderDaysOptions = {
  initialDayKey: string;
  initialItems: Reminder[];
  onFailure: (failure: ActionFailure) => void;
};

export function useReminderDays({
  initialDayKey,
  initialItems,
  onFailure,
}: UseReminderDaysOptions) {
  const [itemsByDay, setItemsByDay] = useState<RemindersByDay>(() => ({
    [initialDayKey]: initialItems,
  }));

  const requestedDays = useRef(new Set([initialDayKey]));

  const setDayItems = useCallback(
    (dayKey: string, update: (items: Reminder[]) => Reminder[]) => {
      setItemsByDay((previous) => withDayItems(previous, dayKey, update));
    },
    [],
  );

  const mergeReminders = useCallback((entries: ReminderSeriesItem[]) => {
    setItemsByDay((previous) => {
      let next = previous;

      for (const entry of entries) {
        next = withDayItems(next, entry.date, (items) =>
          upsertReminder(items, entry.reminder),
        );
      }

      return next;
    });
  }, []);

  const loadDay = useCallback(
    (dayKey: string) => {
      if (requestedDays.current.has(dayKey)) return;
      requestedDays.current.add(dayKey);

      void (async () => {
        try {
          const result = await getRemindersForDateAction(dayKey);

          if (!result.ok) {
            requestedDays.current.delete(dayKey);
            onFailure(result);
            return;
          }

          setItemsByDay((previous) => ({ ...previous, [dayKey]: result.data }));
        } catch {
          requestedDays.current.delete(dayKey);
          onFailure({ message: COMMON_MESSAGES.unexpectedError });
        }
      })();
    },
    [onFailure],
  );

  return { itemsByDay, setDayItems, mergeReminders, loadDay };
}
