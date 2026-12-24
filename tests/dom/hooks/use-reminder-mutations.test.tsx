import { act, renderHook } from "@testing-library/react";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type {
  ReminderFormPayload,
  ReminderSeriesItem,
} from "@/features/reminders/domain/types";
import { useReminderMutations } from "@/features/reminders/hooks/use-reminder-mutations";
import {
  COMMON_MESSAGES,
  REMINDER_MESSAGES,
} from "@/shared/constants/messages";
import type { Reminder } from "@/shared/types/reminder";

const mocks = vi.hoisted(() => ({
  createReminderSeriesAction: vi.fn(),
  deleteReminderAction: vi.fn(),
  updateReminderAction: vi.fn(),
}));

vi.mock("@/features/reminders/actions/reminders", () => mocks);

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

type ItemsUpdater = (items: Reminder[]) => Reminder[];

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

function setup() {
  const setDayItems = vi.fn();
  const mergeReminders = vi.fn();
  const onFailure = vi.fn();

  const { result } = renderHook(() =>
    useReminderMutations({ setDayItems, mergeReminders, onFailure }),
  );

  return { result, setDayItems, mergeReminders, onFailure };
}

function applyUpdater(
  call: unknown[] | undefined,
  items: Reminder[],
): Reminder[] | undefined {
  const updater = call?.[1] as ItemsUpdater | undefined;
  return updater?.(items);
}

const payload: ReminderFormPayload = {
  title: "قرص جدید",
  description: "بعد از ناهار",
  category: "pill",
  hour: 8,
  minute: 30,
  range: "week",
};

beforeEach(() => {
  mocks.createReminderSeriesAction.mockReset();
  mocks.deleteReminderAction.mockReset();
  mocks.updateReminderAction.mockReset();
});

describe("useReminderMutations toggle", () => {
  it("optimistically toggles and applies the server reminder", async () => {
    const reminder = makeReminder();
    const updated = { ...reminder, done: true };
    mocks.updateReminderAction.mockResolvedValue({ ok: true, data: updated });
    const { result, setDayItems, onFailure } = setup();

    await act(async () => {
      await result.current.toggle("2026-12-16", reminder);
    });

    expect(mocks.updateReminderAction).toHaveBeenCalledWith("1", {
      done: true,
    });
    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(setDayItems.mock.calls[0]?.[0]).toBe("2026-12-16");
    expect(applyUpdater(setDayItems.mock.calls[0], [reminder])).toEqual([
      updated,
    ]);
    expect(applyUpdater(setDayItems.mock.calls[1], [reminder])).toEqual([
      updated,
    ]);
    expect(onFailure).not.toHaveBeenCalled();
    expect(result.current.pendingId).toBeNull();
  });

  it("rolls back and reports the failure when the action fails", async () => {
    const reminder = makeReminder();
    const failure = { ok: false, message: "خطا" };
    mocks.updateReminderAction.mockResolvedValue(failure);
    const { result, setDayItems, onFailure } = setup();

    await act(async () => {
      await result.current.toggle("2026-12-16", reminder);
    });

    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(applyUpdater(setDayItems.mock.calls[1], [reminder])).toEqual([
      reminder,
    ]);
    expect(onFailure).toHaveBeenCalledWith(failure);
    expect(result.current.pendingId).toBeNull();
  });

  it("rolls back on a rejected action call", async () => {
    const reminder = makeReminder();
    mocks.updateReminderAction.mockRejectedValue(new Error("network"));
    const { result, setDayItems, onFailure } = setup();

    await act(async () => {
      await result.current.toggle("2026-12-16", reminder);
    });

    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(applyUpdater(setDayItems.mock.calls[1], [reminder])).toEqual([
      reminder,
    ]);
    expect(onFailure).toHaveBeenCalledWith({
      message: COMMON_MESSAGES.unexpectedError,
    });
    expect(result.current.pendingId).toBeNull();
  });
});

describe("useReminderMutations save", () => {
  it("creates a series and merges the returned items", async () => {
    const created = makeReminder({
      id: "9",
      title: "قرص جدید",
      description: "بعد از ناهار",
      time: "08:30",
    });
    const series: ReminderSeriesItem[] = [
      { date: "2026-12-16", reminder: created },
    ];
    mocks.createReminderSeriesAction.mockResolvedValue({
      ok: true,
      data: series,
    });
    const { result, mergeReminders, setDayItems, onFailure } = setup();

    let saved = false;
    await act(async () => {
      saved = await result.current.save("2026-12-16", payload, null);
    });

    expect(saved).toBe(true);
    expect(mocks.createReminderSeriesAction).toHaveBeenCalledWith({
      category: "pill",
      title: "قرص جدید",
      description: "بعد از ناهار",
      date: "2026-12-16",
      time: "08:30",
      days: 7,
    });
    expect(mergeReminders).toHaveBeenCalledWith(series);
    expect(toast.success).toHaveBeenCalledWith(REMINDER_MESSAGES.created);
    expect(setDayItems).not.toHaveBeenCalled();
    expect(onFailure).not.toHaveBeenCalled();
  });

  it("reports a failed creation without merging", async () => {
    const failure = { ok: false, message: "دسته نامعتبر" };
    mocks.createReminderSeriesAction.mockResolvedValue(failure);
    const { result, mergeReminders, onFailure } = setup();

    let saved = true;
    await act(async () => {
      saved = await result.current.save("2026-12-16", payload, null);
    });

    expect(saved).toBe(false);
    expect(mergeReminders).not.toHaveBeenCalled();
    expect(onFailure).toHaveBeenCalledWith(failure);
  });

  it("optimistically edits an existing reminder and applies the server result", async () => {
    const previous = makeReminder();
    const updated = {
      ...previous,
      title: "قرص جدید",
      description: "بعد از ناهار",
      time: "08:30",
    };
    mocks.updateReminderAction.mockResolvedValue({ ok: true, data: updated });
    const { result, setDayItems, onFailure } = setup();

    let saved = false;
    await act(async () => {
      saved = await result.current.save("2026-12-16", payload, previous);
    });

    expect(saved).toBe(true);
    expect(mocks.updateReminderAction).toHaveBeenCalledWith("1", {
      category: "pill",
      title: "قرص جدید",
      description: "بعد از ناهار",
      time: "08:30",
    });
    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(applyUpdater(setDayItems.mock.calls[0], [previous])).toEqual([
      updated,
    ]);
    expect(applyUpdater(setDayItems.mock.calls[1], [previous])).toEqual([
      updated,
    ]);
    expect(toast.success).toHaveBeenCalledWith(REMINDER_MESSAGES.updated);
    expect(onFailure).not.toHaveBeenCalled();
  });

  it("rolls back a failed edit", async () => {
    const previous = makeReminder();
    const failure = { ok: false, message: "ذخیره نشد" };
    mocks.updateReminderAction.mockResolvedValue(failure);
    const { result, setDayItems, onFailure } = setup();

    let saved = true;
    await act(async () => {
      saved = await result.current.save("2026-12-16", payload, previous);
    });

    expect(saved).toBe(false);
    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(applyUpdater(setDayItems.mock.calls[1], [previous])).toEqual([
      previous,
    ]);
    expect(onFailure).toHaveBeenCalledWith(failure);
  });
});

describe("useReminderMutations remove", () => {
  it("removes optimistically and keeps the removal on success", async () => {
    const reminder = makeReminder();
    const other = makeReminder({ id: "2", time: "09:00" });
    mocks.deleteReminderAction.mockResolvedValue({ ok: true, data: null });
    const { result, setDayItems, onFailure } = setup();

    await act(async () => {
      await result.current.remove("2026-12-16", reminder);
    });

    expect(mocks.deleteReminderAction).toHaveBeenCalledWith("1");
    expect(setDayItems).toHaveBeenCalledTimes(1);
    expect(applyUpdater(setDayItems.mock.calls[0], [reminder, other])).toEqual([
      other,
    ]);
    expect(toast.success).toHaveBeenCalledWith(REMINDER_MESSAGES.deleted);
    expect(onFailure).not.toHaveBeenCalled();
  });

  it("restores the reminder when deletion fails", async () => {
    const reminder = makeReminder();
    const other = makeReminder({ id: "2", time: "09:00" });
    const failure = { ok: false, message: "حذف نشد" };
    mocks.deleteReminderAction.mockResolvedValue(failure);
    const { result, setDayItems, onFailure } = setup();

    await act(async () => {
      await result.current.remove("2026-12-16", reminder);
    });

    expect(setDayItems).toHaveBeenCalledTimes(2);
    expect(applyUpdater(setDayItems.mock.calls[1], [other])).toEqual([
      reminder,
      other,
    ]);
    expect(onFailure).toHaveBeenCalledWith(failure);
  });
});
