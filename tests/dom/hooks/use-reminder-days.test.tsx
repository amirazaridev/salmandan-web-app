import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useReminderDays } from "@/features/reminders/hooks/use-reminder-days";
import type { ReminderSeriesItem } from "@/features/reminders/domain/types";
import { COMMON_MESSAGES } from "@/shared/constants/messages";
import type { Reminder } from "@/shared/types/reminder";

const mocks = vi.hoisted(() => ({
  getRemindersForDateAction: vi.fn(),
}));

vi.mock("@/features/reminders/actions/reminders", () => mocks);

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

const r1 = makeReminder({ id: "1" });
const r2 = makeReminder({ id: "2", time: "09:00" });
const r3 = makeReminder({ id: "3", time: "10:00" });

function setup() {
  const onFailure = vi.fn();
  const { result } = renderHook(() =>
    useReminderDays({
      initialDayKey: "2026-12-16",
      initialItems: [r1],
      onFailure,
    }),
  );

  return { result, onFailure };
}

beforeEach(() => {
  mocks.getRemindersForDateAction.mockReset();
});

describe("useReminderDays", () => {
  it("starts with the initial day loaded and other days pending", () => {
    const { result } = setup();

    expect(result.current.itemsByDay["2026-12-16"]).toEqual([r1]);
    expect(result.current.isDayPending("2026-12-16")).toBe(false);
    expect(result.current.isDayPending("2026-12-17")).toBe(true);
  });

  it("loads a day once and caches it", async () => {
    mocks.getRemindersForDateAction.mockResolvedValue({
      ok: true,
      data: [r2],
    });
    const { result } = setup();

    act(() => {
      result.current.loadDay("2026-12-17");
    });

    await waitFor(() => {
      expect(result.current.itemsByDay["2026-12-17"]).toEqual([r2]);
    });
    expect(mocks.getRemindersForDateAction).toHaveBeenCalledTimes(1);
    expect(mocks.getRemindersForDateAction).toHaveBeenCalledWith("2026-12-17");

    act(() => {
      result.current.loadDay("2026-12-17");
    });
    expect(mocks.getRemindersForDateAction).toHaveBeenCalledTimes(1);
  });

  it("marks a failed day and allows retrying it", async () => {
    const failure = { ok: false, message: "خطا در دریافت" };
    mocks.getRemindersForDateAction
      .mockResolvedValueOnce(failure)
      .mockResolvedValueOnce({ ok: true, data: [r2] });
    const { result, onFailure } = setup();

    act(() => {
      result.current.loadDay("2026-12-17");
    });

    await waitFor(() => {
      expect(onFailure).toHaveBeenCalledWith(failure);
    });
    expect(result.current.isDayPending("2026-12-17")).toBe(false);

    act(() => {
      result.current.loadDay("2026-12-17");
    });

    await waitFor(() => {
      expect(result.current.itemsByDay["2026-12-17"]).toEqual([r2]);
    });
    expect(mocks.getRemindersForDateAction).toHaveBeenCalledTimes(2);
  });

  it("reports an unexpected error when the action rejects", async () => {
    mocks.getRemindersForDateAction.mockRejectedValue(new Error("network"));
    const { result, onFailure } = setup();

    act(() => {
      result.current.loadDay("2026-12-17");
    });

    await waitFor(() => {
      expect(onFailure).toHaveBeenCalledWith({
        message: COMMON_MESSAGES.unexpectedError,
      });
    });
    expect(result.current.isDayPending("2026-12-17")).toBe(false);
  });

  it("merges series items across multiple days", () => {
    const { result } = setup();
    const entries: ReminderSeriesItem[] = [
      { date: "2026-12-17", reminder: r2 },
      { date: "2026-12-18", reminder: r3 },
    ];

    act(() => {
      result.current.mergeReminders(entries);
    });

    expect(result.current.itemsByDay["2026-12-16"]).toEqual([r1]);
    expect(result.current.itemsByDay["2026-12-17"]).toEqual([r2]);
    expect(result.current.itemsByDay["2026-12-18"]).toEqual([r3]);
  });

  it("updates a single day through setDayItems", () => {
    const { result } = setup();

    act(() => {
      result.current.setDayItems("2026-12-16", (items) => [...items, r2]);
    });

    expect(result.current.itemsByDay["2026-12-16"]).toEqual([r1, r2]);
  });
});
