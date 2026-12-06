"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BarChartIcon } from "@hugeicons/core-free-icons";

import { GlassCard } from "@/shared/components/ui/glass-card";
import { symptomChartConfig } from "@/features/overview/constants";
import type { SymptomPoint } from "@/features/symptoms/domain/summary";
import { buildTrendChartData } from "./build-trend-chart-data";
import { SymptomsTrendChart } from "./symptoms-trend-chart";
import { TrendDescription } from "./trend-description";
import { TrendEmptyState } from "./trend-empty-state";
import { TrendMetricToggle } from "./trend-metric-toggle";
import {
  rangeLabels,
  type SymptomMetric,
  type TrendRange,
} from "./trend-options";
import { TrendRangeToggle } from "./trend-range-toggle";

type SymptomsTrendCardProps = {
  weekly: SymptomPoint[];
  monthly: SymptomPoint[];
};

export function SymptomsTrendCard({ weekly, monthly }: SymptomsTrendCardProps) {
  const [range, setRange] = useState<TrendRange>("weekly");
  const [metric, setMetric] = useState<SymptomMetric>("pain");

  const points = { weekly, monthly }[range];
  const data = buildTrendChartData({ points, metric, range });

  const recordedCount = data.filter((point) => point.value !== null).length;
  const missingCount = data.length - recordedCount;

  const metricLabel = symptomChartConfig[metric].label;
  const rangeLabel = rangeLabels[range];

  return (
    <GlassCard glass="card" className="xs:p-4 p-3 sm:p-5 lg:p-6">
      <div className="xs:gap-3 flex items-center justify-between gap-2">
        <div className="text-foreground-strong flex items-center gap-1.5">
          <HugeiconsIcon
            icon={BarChartIcon}
            className="text-primary-600 size-5"
            strokeWidth={2}
          />
          <h2 className="xs:text-base text-sm font-bold sm:text-lg lg:text-xl">
            روند علائم شما
          </h2>
        </div>

        <TrendRangeToggle value={range} onChange={setRange} />
      </div>

      <TrendMetricToggle value={metric} onChange={setMetric} className="mt-3" />

      <TrendDescription
        metricLabel={metricLabel}
        rangeLabel={rangeLabel}
        missingCount={missingCount}
        className="mt-3"
      />

      {recordedCount > 0 ? (
        <SymptomsTrendChart
          data={data}
          metric={metric}
          ariaLabel={`نمودار روند ${metricLabel} در ${rangeLabel}`}
        />
      ) : (
        <TrendEmptyState />
      )}
    </GlassCard>
  );
}
