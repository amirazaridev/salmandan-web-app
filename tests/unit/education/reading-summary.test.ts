import { describe, expect, it } from "vitest";

import { readingSummary } from "@/features/education/domain/reading-summary";

describe("readingSummary", () => {
  it("returns zeros for an empty article list", () => {
    expect(readingSummary([])).toEqual({
      percent: 0,
      readCount: 0,
      totalCount: 0,
      totalTime: "0 دقیقه",
    });
  });

  it("averages progress and counts started articles", () => {
    const summary = readingSummary([
      { progress: 100, readMinutes: 10 },
      { progress: 50, readMinutes: 20 },
      { progress: 0, readMinutes: 30 },
    ]);

    expect(summary).toEqual({
      percent: 50,
      readCount: 2,
      totalCount: 3,
      totalTime: "30 دقیقه",
    });
  });

  it("rounds the average percentage", () => {
    expect(
      readingSummary([
        { progress: 100, readMinutes: 1 },
        { progress: 0, readMinutes: 1 },
        { progress: 0, readMinutes: 1 },
      ]).percent,
    ).toBe(33);
  });

  it("formats reading time in hours and minutes", () => {
    expect(
      readingSummary([
        { progress: 100, readMinutes: 45 },
        { progress: 100, readMinutes: 30 },
      ]).totalTime,
    ).toBe("1 ساعت و 15 دقیقه");

    expect(readingSummary([{ progress: 100, readMinutes: 60 }]).totalTime).toBe(
      "1 ساعت",
    );

    expect(
      readingSummary([{ progress: 100, readMinutes: 120 }]).totalTime,
    ).toBe("2 ساعت");
  });
});
