import type { Reminder } from "@/shared/types/reminder";

export type RemindersByDay = Record<string, Reminder[]>;

export function sortByTime(items: Reminder[]): Reminder[] {
  return [...items].sort((a, b) => a.time.localeCompare(b.time));
}

export function replaceReminder(
  items: Reminder[],
  reminder: Reminder,
): Reminder[] {
  return items.map((entry) => (entry.id === reminder.id ? reminder : entry));
}

export function setReminderDone(
  items: Reminder[],
  id: string,
  done: boolean,
): Reminder[] {
  return items.map((entry) => (entry.id === id ? { ...entry, done } : entry));
}

export function removeReminder(items: Reminder[], id: string): Reminder[] {
  return items.filter((entry) => entry.id !== id);
}

export function upsertReminder(
  items: Reminder[],
  reminder: Reminder,
): Reminder[] {
  const exists = items.some((entry) => entry.id === reminder.id);

  return exists
    ? replaceReminder(items, reminder)
    : sortByTime([...items, reminder]);
}

export function withDayItems(
  days: RemindersByDay,
  dayKey: string,
  update: (items: Reminder[]) => Reminder[],
): RemindersByDay {
  return { ...days, [dayKey]: update(days[dayKey] ?? []) };
}
