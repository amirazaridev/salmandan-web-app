import { describe, expect, it } from "vitest";

import {
  buildDayRange,
  buildDaySpan,
  dayKeyInTehran,
  dayKeyToUtcDate,
  formatJalaliLong,
  getJalaliDateParts,
  shiftDayKey,
  timeKeyInTehran,
  utcDateToDayKey,
} from "@/shared/lib/date";

describe("Tehran day and time keys", () => {
  it("uses the Asia/Tehran calendar day around UTC midnight", () => {
    expect(dayKeyInTehran(new Date("2026-12-16T20:29:59Z"))).toBe("2026-12-16");
    expect(dayKeyInTehran(new Date("2026-12-16T20:30:00Z"))).toBe("2026-12-17");
  });

  it("formats the Tehran clock in 24-hour HH:MM", () => {
    expect(timeKeyInTehran(new Date("2026-12-16T20:30:00Z"))).toBe("00:00");
    expect(timeKeyInTehran(new Date("2026-12-16T07:05:00Z"))).toBe("10:35");
  });

  it("round-trips between day keys and UTC dates", () => {
    const date = dayKeyToUtcDate("2026-12-16");
    expect(date.toISOString()).toBe("2026-12-16T00:00:00.000Z");
    expect(utcDateToDayKey(date)).toBe("2026-12-16");
  });
});

describe("shiftDayKey", () => {
  it("crosses month and year boundaries in both directions", () => {
    expect(shiftDayKey("2026-12-31", 1)).toBe("2027-01-01");
    expect(shiftDayKey("2027-01-01", -1)).toBe("2026-12-31");
    expect(shiftDayKey("2026-03-01", -1)).toBe("2026-02-28");
    expect(shiftDayKey("2026-12-16", 0)).toBe("2026-12-16");
  });
});

describe("buildDayRange and buildDaySpan", () => {
  it("builds an inclusive range around a day", () => {
    expect(buildDayRange("2026-12-16", 2, 1)).toEqual([
      "2026-12-14",
      "2026-12-15",
      "2026-12-16",
      "2026-12-17",
    ]);
  });

  it("builds a forward span of N days", () => {
    expect(buildDaySpan("2026-12-30", 3)).toEqual([
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
    ]);
    expect(buildDaySpan("2026-12-30", 1)).toEqual(["2026-12-30"]);
  });
});

describe("Jalali formatting", () => {
  it("extracts Jalali parts for Nowruz", () => {
    expect(getJalaliDateParts("2026-03-21")).toEqual({
      weekday: "شنبه",
      day: "۱",
      month: "فروردین",
      year: "۱۴۰۵",
    });
  });

  it("formats a long Jalali date", () => {
    expect(formatJalaliLong("2026-12-16")).toBe("چهارشنبه ۲۵ آذر ۱۴۰۵");
  });
});
