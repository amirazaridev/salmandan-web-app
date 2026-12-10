import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart";
import { symptomChartConfig } from "@/features/overview/constants";
import type { TrendChartPoint } from "./build-trend-chart-data";
import type { SymptomMetric } from "./trend-options";

type SymptomsTrendChartProps = {
  data: TrendChartPoint[];
  metric: SymptomMetric;
  ariaLabel: string;
};

export function SymptomsTrendChart({
  data,
  metric,
  ariaLabel,
}: SymptomsTrendChartProps) {
  const chartConfig: ChartConfig = {
    ...symptomChartConfig,
    value: { label: symptomChartConfig[metric].label },
  };

  return (
    <ChartContainer
      config={chartConfig}
      dir="ltr"
      aria-label={ariaLabel}
      className="mt-2 aspect-auto h-56 w-full sm:h-64 lg:h-72"
    >
      <LineChart
        data={data}
        margin={{ top: 22, right: 30, left: 0, bottom: 4 }}
        accessibilityLayer={false}
      >
        <CartesianGrid
          stroke="var(--color-primary-200)"
          strokeOpacity={0.75}
          vertical={false}
        />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tickMargin={10}
          interval={0}
          tick={{ fontSize: 11, fill: "var(--color-primary-800)" }}
        />
        <YAxis
          width={32}
          domain={[0, 10]}
          ticks={[0, 2, 4, 6, 8, 10]}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "var(--color-primary-800)" }}
        />
        <ChartTooltip
          cursor={{ stroke: "var(--color-primary-300)", strokeWidth: 1 }}
          content={<ChartTooltipContent />}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={`var(--color-${metric})`}
          strokeWidth={3.5}
          dot={{ r: 5, fill: "#ffffff", strokeWidth: 3 }}
          activeDot={{ r: 7, fill: "#ffffff", strokeWidth: 3 }}
          connectNulls={false}
          animationDuration={600}
        >
          <LabelList
            dataKey="display"
            position="top"
            offset={8}
            fontSize={12}
            fontWeight={700}
            fill="var(--color-foreground-strong)"
          />
        </Line>
      </LineChart>
    </ChartContainer>
  );
}
