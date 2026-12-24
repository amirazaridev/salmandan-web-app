import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useTodayKey } from "@/features/reminders/hooks/use-today-key";
import { useDayRollover } from "@/shared/hooks/use-day-rollover";

const ONE_MINUTE = 60_000;
// 10:00 UTC is 13:30 in Tehran (UTC+3:30).
const NOON_TEHRAN = new Date("2026-12-16T10:00:00Z");
// 20:31 UTC is 00:01 the next day in Tehran.
const AFTER_MIDNIGHT_TEHRAN = new Date("2026-12-16T20:31:00Z");

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOON_TEHRAN);
});

describe("useTodayKey", () => {
  it("keeps the initial key while the Tehran day has not changed", () => {
    const { result } = renderHook(() => useTodayKey("2026-12-16"));

    expect(result.current).toBe("2026-12-16");

    vi.setSystemTime(new Date("2026-12-16T15:00:00Z"));
    act(() => {
      vi.advanceTimersByTime(ONE_MINUTE);
    });

    expect(result.current).toBe("2026-12-16");
  });

  it("updates after the Tehran midnight passes", () => {
    const { result } = renderHook(() => useTodayKey("2026-12-16"));

    vi.setSystemTime(AFTER_MIDNIGHT_TEHRAN);
    act(() => {
      vi.advanceTimersByTime(ONE_MINUTE);
    });

    expect(result.current).toBe("2026-12-17");
  });
});

describe("useDayRollover", () => {
  it("does not fire during the same Tehran day", () => {
    const onRollover = vi.fn();
    renderHook(() => useDayRollover(onRollover));

    act(() => {
      vi.advanceTimersByTime(ONE_MINUTE);
    });

    expect(onRollover).not.toHaveBeenCalled();
  });

  it("fires once with the new day key after midnight", () => {
    const onRollover = vi.fn();
    renderHook(() => useDayRollover(onRollover));

    vi.setSystemTime(AFTER_MIDNIGHT_TEHRAN);
    act(() => {
      vi.advanceTimersByTime(ONE_MINUTE);
    });

    expect(onRollover).toHaveBeenCalledTimes(1);
    expect(onRollover).toHaveBeenCalledWith("2026-12-17");

    act(() => {
      vi.advanceTimersByTime(ONE_MINUTE);
    });
    expect(onRollover).toHaveBeenCalledTimes(1);
  });

  it("checks immediately when the tab becomes visible again", () => {
    const onRollover = vi.fn();
    renderHook(() => useDayRollover(onRollover));

    vi.setSystemTime(AFTER_MIDNIGHT_TEHRAN);
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });

    expect(onRollover).toHaveBeenCalledWith("2026-12-17");
  });
});
