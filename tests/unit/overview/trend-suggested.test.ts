import { describe, expect, it } from "vitest";

import { buildTrendChartData } from "@/features/overview/components/symptoms-trend-card/build-trend-chart-data";
import {
  isSymptomMetric,
  isTrendRange,
} from "@/features/overview/components/symptoms-trend-card/trend-options";
import { pickSuggestedArticle } from "@/features/overview/domain/suggested-article";
import type { SymptomPoint } from "@/features/symptoms/domain/summary";
import type { ArticleSummary } from "@/features/education/domain/types";

const points: SymptomPoint[] = [
  { label: "شنبه", pain: 7.5, fatigue: 5, nausea: 2.5, hasRecord: true },
  { label: "یکشنبه", pain: 0, fatigue: 0, nausea: 0, hasRecord: false },
  { label: "دوشنبه", pain: 2, fatigue: 8, nausea: 0, hasRecord: true },
];

describe("buildTrendChartData", () => {
  it("selects the requested metric for recorded days", () => {
    expect(buildTrendChartData({ points, metric: "pain" })).toEqual([
      { label: "شنبه", value: 7.5, display: 7.5 },
      { label: "یکشنبه", value: null, display: "" },
      { label: "دوشنبه", value: 2, display: 2 },
    ]);

    expect(buildTrendChartData({ points, metric: "fatigue" })).toEqual([
      { label: "شنبه", value: 5, display: 5 },
      { label: "یکشنبه", value: null, display: "" },
      { label: "دوشنبه", value: 8, display: 8 },
    ]);
  });

  it("returns an empty series for no points", () => {
    expect(buildTrendChartData({ points: [], metric: "nausea" })).toEqual([]);
  });
});

describe("trend option guards", () => {
  it("recognizes symptom metrics", () => {
    expect(isSymptomMetric("pain")).toBe(true);
    expect(isSymptomMetric("fatigue")).toBe(true);
    expect(isSymptomMetric("nausea")).toBe(true);
    expect(isSymptomMetric("mood")).toBe(false);
  });

  it("recognizes trend ranges", () => {
    expect(isTrendRange("weekly")).toBe(true);
    expect(isTrendRange("monthly")).toBe(true);
    expect(isTrendRange("yearly")).toBe(false);
  });
});

describe("pickSuggestedArticle", () => {
  const articles: ArticleSummary[] = [
    {
      slug: "done",
      title: "تکمیل شده",
      excerpt: "e1",
      category: "physical",
      readMinutes: 3,
      progress: 100,
      coverImage: null,
    },
    {
      slug: "in-progress",
      title: "در حال مطالعه",
      excerpt: "e2",
      category: "psychological",
      readMinutes: 4,
      progress: 40,
      coverImage: "/images/education/ravani.png",
    },
    {
      slug: "not-started",
      title: "شروع نشده",
      excerpt: "e3",
      category: "physical",
      readMinutes: 5,
      progress: 0,
      coverImage: null,
    },
  ];

  it("returns null when there are no articles", () => {
    expect(pickSuggestedArticle([])).toBeNull();
  });

  it("picks the first article that is not completed", () => {
    expect(pickSuggestedArticle(articles)).toEqual({
      slug: "in-progress",
      title: "در حال مطالعه",
      excerpt: "e2",
      readMinutes: 4,
      progress: 40,
      coverImage: "/images/education/ravani.png",
    });
  });

  it("falls back to the first article when everything is completed", () => {
    const completed = articles.map((article) => ({
      ...article,
      progress: 100,
    }));

    expect(pickSuggestedArticle(completed)?.slug).toBe("done");
  });
});
