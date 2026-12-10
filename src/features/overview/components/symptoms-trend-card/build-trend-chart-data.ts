import type { SymptomPoint } from "@/features/symptoms/domain/summary";
import type { SymptomMetric } from "./trend-options";


export type TrendChartPoint = {
  label: string;
  value: number | null;
  display: number | "";
};

export function buildTrendChartData({
  points,
  metric,
}: {
  points: SymptomPoint[];
  metric: SymptomMetric;
}): TrendChartPoint[] {
  return points.map((point) => {
    const isRecorded = point.hasRecord !== false;

    return {
      label: point.label,
      value: isRecorded ? point[metric] : null,
      display: isRecorded ? point[metric] : "",
    };
  });
}
