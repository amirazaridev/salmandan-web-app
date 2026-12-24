import { describe, expect, it } from "vitest";

import { answeredPercent } from "@/features/symptoms/domain/progress";
import {
  monthlyPoints,
  weeklyPoints,
  type DatedSymptomPoint,
} from "@/features/symptoms/domain/summary";
import { BASE_QUESTION_IDS } from "@/features/symptoms/domain/questions";
import { getJalaliDateParts, shiftDayKey } from "@/shared/lib/date";

function fullBaseAnswers(): Record<string, string> {
  return Object.fromEntries(BASE_QUESTION_IDS.map((id) => [id, "no"]));
}

describe("answeredPercent", () => {
  it("returns 0 for no answers", () => {
    expect(answeredPercent({})).toBe(0);
  });

  it("returns 100 when every expected question is answered", () => {
    expect(answeredPercent(fullBaseAnswers())).toBe(100);
  });

  it("counts required follow-ups in the denominator", () => {
    // 16 base questions + nauseaSeverity = 17 expected, 1 answered.
    expect(answeredPercent({ nausea: "yes" })).toBe(6);
    // 2 of 17 answered.
    expect(answeredPercent({ nausea: "yes", nauseaSeverity: "high" })).toBe(12);
  });

  it("ignores blank answers", () => {
    expect(answeredPercent({ mood: "   " })).toBe(0);
  });
});

describe("weeklyPoints", () => {
  const today = "2026-12-16";

  it("returns seven empty points when there are no records", () => {
    const points = weeklyPoints([], today);

    expect(points).toHaveLength(7);
    expect(points.every((point) => point.hasRecord === false)).toBe(true);
    expect(points.every((point) => point.pain === 0)).toBe(true);
    expect(points[6]?.label).toBe(getJalaliDateParts(today).weekday);
    expect(points[0]?.label).toBe(
      getJalaliDateParts(shiftDayKey(today, -6)).weekday,
    );
  });

  it("maps records onto the matching day", () => {
    const records: DatedSymptomPoint[] = [
      { date: "2026-12-16", pain: 7.5, fatigue: 5, nausea: 2.5 },
      { date: "2026-12-10", pain: 2.5, fatigue: 0, nausea: 0 },
      { date: "2026-12-01", pain: 10, fatigue: 10, nausea: 10 },
    ];

    const points = weeklyPoints(records, today);

    expect(points[6]).toMatchObject({
      pain: 7.5,
      fatigue: 5,
      nausea: 2.5,
      hasRecord: true,
    });
    expect(points[0]).toMatchObject({
      pain: 2.5,
      fatigue: 0,
      nausea: 0,
      hasRecord: true,
    });
    expect(points[1]?.hasRecord).toBe(false);
  });

  it("rounds values to one decimal place", () => {
    const points = weeklyPoints(
      [{ date: "2026-12-16", pain: 7.26, fatigue: 3.33, nausea: 1.04 }],
      today,
    );

    expect(points[6]).toMatchObject({ pain: 7.3, fatigue: 3.3, nausea: 1 });
  });
});

describe("monthlyPoints", () => {
  const today = "2026-12-16";

  it("returns four empty weekly buckets when there are no records", () => {
    const points = monthlyPoints([], today);

    expect(points.map((point) => point.label)).toEqual([
      "هفته اول",
      "هفته دوم",
      "هفته سوم",
      "هفته چهارم",
    ]);
    expect(points.every((point) => point.hasRecord === false)).toBe(true);
  });

  it("averages records per weekly bucket", () => {
    // Bucket 4 covers 2026-12-10 .. 2026-12-16.
    const records: DatedSymptomPoint[] = [
      { date: "2026-12-10", pain: 10, fatigue: 0, nausea: 4 },
      { date: "2026-12-16", pain: 5, fatigue: 10, nausea: 0 },
      // Bucket 1 covers 2026-11-19 .. 2026-11-25.
      { date: "2026-11-20", pain: 3, fatigue: 6, nausea: 9 },
    ];

    const points = monthlyPoints(records, today);

    expect(points[0]).toMatchObject({
      pain: 3,
      fatigue: 6,
      nausea: 9,
      hasRecord: true,
    });
    expect(points[1]?.hasRecord).toBe(false);
    expect(points[2]?.hasRecord).toBe(false);
    expect(points[3]).toMatchObject({
      pain: 7.5,
      fatigue: 5,
      nausea: 2,
      hasRecord: true,
    });
  });

  it("keeps bucket boundaries exclusive of neighbouring weeks", () => {
    const points = monthlyPoints(
      [
        { date: "2026-11-26", pain: 4, fatigue: 4, nausea: 4 },
        { date: "2026-11-25", pain: 8, fatigue: 8, nausea: 8 },
      ],
      today,
    );

    expect(points[0]?.pain).toBe(8);
    expect(points[1]?.pain).toBe(4);
  });
});
