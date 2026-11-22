"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BarChartIcon } from "@hugeicons/core-free-icons";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { GlassCard } from "@/shared/ui/glass-card";
import { ChartContainer, type ChartConfig } from "@/shared/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group";
import {
  monthlySymptomData,
  symptomChartConfig,
  weeklySymptomData,
} from "@/features/overview/data/home-data";

const chartConfig: ChartConfig = { ...symptomChartConfig };

const ranges = [
  { value: "7d", label: "۷ روز اخیر" },
  { value: "30d", label: "۳۰ روز اخیر" },
] as const;

export function SymptomsTrendCard() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");

  const data = React.useMemo(
    () =>
      [...(range === "7d" ? weeklySymptomData : monthlySymptomData)].reverse(),
    [range],
  );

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

        <ToggleGroup
          type="single"
          value={range}
          onValueChange={(value) => {
            if (value === "7d" || value === "30d") setRange(value);
          }}
          dir="rtl"
          spacing={0}
          aria-label="بازه زمانی نمودار علائم"
          className="rounded-full border border-white/70 bg-white/45 p-1 shadow-xs backdrop-blur-md lg:p-1.5"
        >
          {ranges.map((item) => (
            <ToggleGroupItem
              key={item.value}
              value={item.value}
              className="text-primary-800/80 hover:bg-primary-50/70 data-[state=on]:from-primary-500 data-[state=on]:to-primary-700 data-[state=on]:shadow-primary h-8 rounded-full border-0 px-3 text-xs font-bold data-[state=on]:bg-linear-to-b data-[state=on]:text-white data-[state=on]:hover:text-white sm:h-9 sm:px-4 lg:h-10 lg:px-5 lg:text-sm"
            >
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="text-primary-900/80 mt-4 flex items-center justify-center gap-5 text-xs font-semibold lg:gap-7 lg:text-sm">
        <span className="flex items-center gap-1.5">
          <span className="bg-chart-1 size-2.5 rounded-full" />
          درد
        </span>
        <span className="flex items-center gap-1.5">
          <span className="bg-chart-2 size-2.5 rounded-full" />
          خستگی
        </span>
        <span className="flex items-center gap-1.5">
          <span className="bg-chart-3 size-2.5 rounded-full" />
          تهوع
        </span>
      </div>

      <ChartContainer
        config={chartConfig}
        dir="ltr"
        aria-label="نمودار روند علائم در روزهای اخیر"
        className="mt-2 aspect-auto h-52 w-full sm:h-56 lg:h-72"
      >
        <LineChart
          data={data}
          margin={{ top: 14, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            stroke="var(--color-primary-200)"
            strokeOpacity={0.8}
            strokeDasharray="0"
            vertical
            horizontal
          />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            minTickGap={4}
            interval="preserveStartEnd"
            tick={{ fontSize: 11, fill: "var(--color-primary-800)" }}
          />
          <YAxis
            width={30}
            domain={[0, 8]}
            ticks={[0, 2, 4, 6, 8]}
            axisLine={false}
            tickLine={false}
            orientation="left"
            tick={{ fontSize: 12, fill: "var(--color-primary-800)" }}
          />

          <Line
            type="monotone"
            dataKey="pain"
            stroke="var(--color-pain)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#ffffff", strokeWidth: 2.5 }}
            activeDot={false}
            animationDuration={800}
          />
          <Line
            type="monotone"
            dataKey="fatigue"
            stroke="var(--color-fatigue)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#ffffff", strokeWidth: 2.5 }}
            activeDot={false}
            animationDuration={900}
          />
          <Line
            type="monotone"
            dataKey="nausea"
            stroke="var(--color-nausea)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#ffffff", strokeWidth: 2.5 }}
            activeDot={false}
            animationDuration={1000}
          />
        </LineChart>
      </ChartContainer>
    </GlassCard>
  );
}
