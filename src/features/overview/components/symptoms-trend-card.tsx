"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { BarChartIcon } from "@hugeicons/core-free-icons";
import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/shared/components/ui/toggle-group";
import { symptomChartConfig } from "@/features/overview/constants";
import type { SymptomPoint } from "@/features/symptoms/domain/summary";

const metrics = [
  { value: "pain", label: "درد" },
  { value: "fatigue", label: "خستگی" },
  { value: "nausea", label: "تهوع" },
] as const;

type Metric = (typeof metrics)[number]["value"];

const ranges = [
  { value: "7d", label: "۷ روز اخیر" },
  { value: "30d", label: "۴ هفته اخیر" },
] as const;

type Range = (typeof ranges)[number]["value"];

type SymptomsTrendCardProps = {
  weekly: SymptomPoint[];
  monthly: SymptomPoint[];
};

export function SymptomsTrendCard({ weekly, monthly }: SymptomsTrendCardProps) {
  const [range, setRange] = React.useState<Range>("7d");
  const [metric, setMetric] = React.useState<Metric>("pain");

  const metricLabel =
    metrics.find((item) => item.value === metric)?.label ?? "علائم";
  const rangeLabel = ranges.find((item) => item.value === range)?.label ?? "";

  const chartConfig: ChartConfig = React.useMemo(
    () => ({
      ...symptomChartConfig,
      value: { label: metricLabel },
    }),
    [metricLabel],
  );

  const source = React.useMemo(
    // The API sends both ranges oldest → newest, with today as the last weekly
    // point. Keep that order so "(امروز)" lands on today instead of the oldest
    // day, and the 4-week range starts at هفته اول.
    () => (range === "7d" ? weekly : monthly),
    [range, weekly, monthly],
  );

  const data = React.useMemo(
    () =>
      source.map((point, index) => {
        const recorded = point.hasRecord !== false;
        const value = recorded ? point[metric] : null;

        return {
          label:
            range === "7d" && index === source.length - 1
              ? `${point.label} (امروز)`
              : point.label,
          value,
          display: recorded ? point[metric] : "",
        };
      }),
    [source, metric, range],
  );

  const hasAnyRecord = data.some((item) => item.value !== null);
  const missingCount =
    data.length - data.filter((item) => item.value !== null).length;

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

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <span className="text-subtle-foreground ml-1 text-xs font-semibold sm:text-sm">
          نمایش:
        </span>
        <ToggleGroup
          type="single"
          value={metric}
          onValueChange={(value) => {
            if (value === "pain" || value === "fatigue" || value === "nausea") {
              setMetric(value);
            }
          }}
          dir="rtl"
          spacing={0}
          aria-label="نوع علامت نمایش داده شده در نمودار"
          className="rounded-full border border-white/70 bg-white/45 p-1 shadow-xs backdrop-blur-md"
        >
          {metrics.map((item) => (
            <ToggleGroupItem
              key={item.value}
              value={item.value}
              className="text-primary-800/80 hover:bg-primary-50/70 data-[state=on]:from-primary-100 data-[state=on]:to-primary-50 data-[state=on]:border-primary-300 data-[state=on]:text-primary-900 h-9 gap-1.5 rounded-full px-3 text-xs font-bold data-[state=on]:bg-linear-to-b sm:px-4 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full"
                style={{
                  backgroundColor: symptomChartConfig[item.value].color,
                }}
              />
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="bg-primary-50/70 text-primary-900/80 mt-3 rounded-2xl px-3 py-2.5 text-xs leading-relaxed sm:text-sm">
        <p className="font-bold">
          نمودار {metricLabel} را در {rangeLabel} نشان میدهد.
        </p>
        <p>
          عدد کمتر یعنی علائم خفیفتر؛ ۰ یعنی بدون علائم و ۱۰ یعنی شدیدترین حالت.
        </p>
        {missingCount > 0 ? (
          <p className="text-subtle-foreground mt-1">
            در {missingCount} مورد از این بازه علائمی ثبت نشده، بنابراین عددی
            برای آنها نشان داده نمیشود.
          </p>
        ) : null}
      </div>

      {hasAnyRecord ? (
        <ChartContainer
          config={chartConfig}
          dir="ltr"
          aria-label={`نمودار روند ${metricLabel} در ${rangeLabel}`}
          className="mt-2 aspect-auto h-56 w-full sm:h-64 lg:h-72"
        >
          <LineChart
            data={data}
            margin={{ top: 22, right: 10, left: 0, bottom: 4 }}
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
      ) : (
        <div className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="text-foreground-strong text-sm font-bold">
            هنوز علائمی برای نمایش وجود ندارد
          </p>
          <p className="text-subtle-foreground max-w-sm text-xs leading-relaxed">
            با ثبت علائم امروز، نمودار برای شما نمایش داده میشود و میتوانید
            تغییرات حال خود را در روزهای آینده ببینید.
          </p>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-1 h-9 text-xs"
          >
            <Link href="/dashboard/symptoms">ثبت علائم امروز</Link>
          </Button>
        </div>
      )}
    </GlassCard>
  );
}
