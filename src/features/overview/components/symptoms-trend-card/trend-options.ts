import { symptomChartConfig } from "@/features/overview/constants";

export type SymptomMetric = keyof typeof symptomChartConfig;

export const metricOptions = (
  Object.keys(symptomChartConfig) as SymptomMetric[]
).map((value) => ({ value, ...symptomChartConfig[value] }));

export function isSymptomMetric(value: string): value is SymptomMetric {
  return metricOptions.some((option) => option.value === value);
}

export const rangeLabels = {
  weekly: "۷ روز اخیر",
  monthly: "۴ هفته اخیر",
} as const;

export type TrendRange = keyof typeof rangeLabels;

export const rangeOptions = (Object.keys(rangeLabels) as TrendRange[]).map(
  (value) => ({ value, label: rangeLabels[value] }),
);

export function isTrendRange(value: string): value is TrendRange {
  return rangeOptions.some((option) => option.value === value);
}
