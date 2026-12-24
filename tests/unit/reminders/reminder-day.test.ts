import { describe, expect, it } from "vitest";

import {
  removeReminder,
  replaceReminder,
  setReminderDone,
  sortByTime,
  upsertReminder,
  withDayItems,
  type RemindersByDay,
} from "@/features/reminders/domain/reminder-day";
import type { Reminder } from "@/shared/types/reminder";

function makeReminder(overrides: Partial<Reminder> = {}): Reminder {
  return {
    id: "1",
    category: "pill",
    title: "قرص فشار خون",
    description: "",
    time: "08:00",
    period: "صبح",
    done: false,
    ...overrides,
  };
}

describe("reminder-day helpers", () => {
  it("sorts by time without mutating the input", () => {
    const items = [
      makeReminder({ id: "b", time: "20:00" }),
      makeReminder({ id: "a", time: "08:00" }),
      makeReminder({ id: "c", time: "13:30" }),
    ];

    const sorted = sortByTime(items);

    expect(sorted.map((item) => item.id)).toEqual(["a", "c", "b"]);
    expect(items.map((item) => item.id)).toEqual(["b", "a", "c"]);
  });

  it("replaces a reminder by id", () => {
    const items = [makeReminder({ id: "1" }), makeReminder({ id: "2" })];
    const updated = makeReminder({ id: "2", title: "قرص جدید" });

    expect(replaceReminder(items, updated)).toEqual([items[0], updated]);
  });

  it("toggles the done flag by id", () => {
    const items = [makeReminder({ id: "1" }), makeReminder({ id: "2" })];

    const result = setReminderDone(items, "2", true);

    expect(result[0]?.done).toBe(false);
    expect(result[1]?.done).toBe(true);
  });

  it("removes a reminder by id", () => {
    const items = [makeReminder({ id: "1" }), makeReminder({ id: "2" })];

    expect(removeReminder(items, "1").map((item) => item.id)).toEqual(["2"]);
  });

  it("inserts a new reminder in time order", () => {
    const items = [
      makeReminder({ id: "1", time: "08:00" }),
      makeReminder({ id: "3", time: "20:00" }),
    ];
    const inserted = makeReminder({ id: "2", time: "13:30" });

    expect(upsertReminder(items, inserted).map((item) => item.id)).toEqual([
      "1",
      "2",
      "3",
    ]);
  });

  it("replaces an existing reminder when upserting", () => {
    const items = [makeReminder({ id: "1", time: "08:00" })];
    const updated = makeReminder({ id: "1", time: "09:00", title: "به‌روز" });

    expect(upsertReminder(items, updated)).toEqual([updated]);
  });

  it("updates one day immutably", () => {
    const days: RemindersByDay = {
      "2026-12-15": [makeReminder({ id: "old" })],
      "2026-12-16": [makeReminder({ id: "1" })],
    };

    const next = withDayItems(days, "2026-12-16", (items) => [
      ...items,
      makeReminder({ id: "2" }),
    ]);

    expect(next["2026-12-16"]?.map((item) => item.id)).toEqual(["1", "2"]);
    expect(next["2026-12-15"]).toBe(days["2026-12-15"]);
    expect(days["2026-12-16"]).toHaveLength(1);
  });

  it("starts an empty list for a day that is not loaded yet", () => {
    const next = withDayItems({}, "2026-12-17", (items) => [
      ...items,
      makeReminder({ id: "new" }),
    ]);

    expect(next["2026-12-17"]?.map((item) => item.id)).toEqual(["new"]);
  });
});
