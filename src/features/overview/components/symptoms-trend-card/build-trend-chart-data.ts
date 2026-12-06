import type { SymptomPoint } from "@/features/symptoms/domain/summary";
import type { SymptomMetric, TrendRange } from "./trend-options";

const TODAY_SUFFIX = "(امروز)";

export type TrendChartPoint = {
  label: string;
  value: number | null;
  display: number | "";
};

export function buildTrendChartData({
  points,
  metric,
  range,
}: {
  points: SymptomPoint[];
  metric: SymptomMetric;
  range: TrendRange;
}): TrendChartPoint[] {
  return points.map((point, index) => {
    const isRecorded = point.hasRecord !== false;
    const isToday = range === "weekly" && index === points.length - 1;

    return {
      label: isToday ? `${point.label} ${TODAY_SUFFIX}` : point.label,
      value: isRecorded ? point[metric] : null,
      display: isRecorded ? point[metric] : "",
    };
  });
}
