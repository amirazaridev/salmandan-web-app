import { describe, expect, it } from "vitest";

import {
  buildCategories,
  UNKNOWN_CATEGORY,
} from "@/features/reminders/domain/reminders";
import {
  buildCategoryIndex,
  countDone,
  countRemindersByCategory,
  filterRemindersByCategory,
} from "@/features/reminders/domain/reminder-selectors";
import { CATEGORY_ICONS } from "@/shared/constants/icons";
import type { Reminder } from "@/shared/types/reminder";

function makeReminder(overrides: Partial<Reminder> = {}): Reminder {
  return {
    id: "1",
    category: "pill",
    title: "قرص",
    description: "",
    time: "08:00",
    period: "صبح",
    done: false,
    ...overrides,
  };
}

describe("reminder selectors", () => {
  const items = [
    makeReminder({ id: "1", category: "pill", done: true }),
    makeReminder({ id: "2", category: "pill", done: false }),
    makeReminder({ id: "3", category: "walking", done: true }),
  ];

  it("counts completed reminders", () => {
    expect(countDone(items)).toBe(2);
    expect(countDone([])).toBe(0);
  });

  it("filters by category and treats all as a pass-through", () => {
    expect(filterRemindersByCategory(items, "all")).toBe(items);
    expect(
      filterRemindersByCategory(items, "pill").map((item) => item.id),
    ).toEqual(["1", "2"]);
    expect(filterRemindersByCategory(items, "water")).toEqual([]);
  });

  it("counts reminders per category", () => {
    expect(countRemindersByCategory(items)).toEqual({ pill: 2, walking: 1 });
    expect(countRemindersByCategory([])).toEqual({});
  });

  it("builds a category lookup map", () => {
    const index = buildCategoryIndex([
      { id: "pill", label: "دارو", icon: CATEGORY_ICONS.pill, tone: "green" },
      {
        id: "walking",
        label: "پیاده‌روی",
        icon: CATEGORY_ICONS.walking,
        tone: "blue",
      },
    ]);

    expect(index.get("pill")?.label).toBe("دارو");
    expect(index.get("missing")).toBeUndefined();
  });
});

describe("buildCategories", () => {
  it("maps API categories to icons and tones with safe fallbacks", () => {
    const categories = buildCategories([
      { id: "pill", label: "دارو", icon: "pill", tone: "green" },
      { id: "mystery", label: "ناشناخته", icon: "nope", tone: "bogus" },
    ]);

    expect(categories[0]).toMatchObject({
      id: "pill",
      label: "دارو",
      icon: CATEGORY_ICONS.pill,
      tone: "green",
    });
    expect(categories[1]).toMatchObject({
      id: "mystery",
      icon: CATEGORY_ICONS.default,
      tone: "blue",
    });
  });

  it("exposes an unknown category fallback", () => {
    expect(UNKNOWN_CATEGORY).toMatchObject({
      id: "unknown",
      label: "سایر",
      tone: "blue",
      icon: CATEGORY_ICONS.default,
    });
  });
});
