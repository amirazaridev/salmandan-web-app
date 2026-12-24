import { describe, expect, it } from "vitest";

import {
  formatTimeValue,
  hasTimePassed,
  isValidTimeParts,
  normalizeTime,
  parseTimeValue,
  periodFromHour,
  periodFromTime,
} from "@/shared/lib/time";

describe("normalizeTime", () => {
  it("pads a single-digit hour and keeps minutes", () => {
    expect(normalizeTime("9:05")).toBe("09:05");
    expect(normalizeTime("23:59")).toBe("23:59");
    expect(normalizeTime("00:00")).toBe("00:00");
  });

  it("converts Persian digits to ASCII", () => {
    expect(normalizeTime("۸:۰۵")).toBe("08:05");
    expect(normalizeTime(" ۱۲:۳۰ ")).toBe("12:30");
  });

  it("rejects out-of-range or malformed values", () => {
    expect(normalizeTime("24:00")).toBeNull();
    expect(normalizeTime("12:60")).toBeNull();
    expect(normalizeTime("12:5")).toBeNull();
    expect(normalizeTime("12")).toBeNull();
    expect(normalizeTime("")).toBeNull();
    expect(normalizeTime("abc")).toBeNull();
  });
});

describe("time helpers", () => {
  it("formats hour and minute as HH:MM", () => {
    expect(formatTimeValue(7, 5)).toBe("07:05");
    expect(formatTimeValue(0, 0)).toBe("00:00");
    expect(formatTimeValue(23, 59)).toBe("23:59");
  });

  it("parses and clamps out-of-range parts", () => {
    expect(parseTimeValue("08:30")).toEqual({ hour: 8, minute: 30 });
    expect(parseTimeValue("99:99")).toEqual({ hour: 23, minute: 59 });
    expect(parseTimeValue("")).toEqual({ hour: 0, minute: 0 });
  });

  it("validates integer parts inside their ranges", () => {
    expect(isValidTimeParts(0, 0)).toBe(true);
    expect(isValidTimeParts(23, 59)).toBe(true);
    expect(isValidTimeParts(24, 0)).toBe(false);
    expect(isValidTimeParts(12, 60)).toBe(false);
    expect(isValidTimeParts(12.5, 0)).toBe(false);
  });

  it("detects whether a time has already passed", () => {
    expect(hasTimePassed("08:00", "09:00")).toBe(true);
    expect(hasTimePassed("09:00", "09:00")).toBe(false);
    expect(hasTimePassed("10:00", "09:00")).toBe(false);
  });

  it("maps hours to Persian day periods at the boundaries", () => {
    expect(periodFromHour(4)).toBe("شب");
    expect(periodFromHour(5)).toBe("صبح");
    expect(periodFromHour(11)).toBe("صبح");
    expect(periodFromHour(12)).toBe("ظهر");
    expect(periodFromHour(16)).toBe("ظهر");
    expect(periodFromHour(17)).toBe("عصر");
    expect(periodFromHour(19)).toBe("عصر");
    expect(periodFromHour(20)).toBe("شب");
    expect(periodFromHour(0)).toBe("شب");
    expect(periodFromTime("13:45")).toBe("ظهر");
  });
});
