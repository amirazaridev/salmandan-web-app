import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/shared/components/ui/toggle-group";
import { cn } from "@/shared/lib/utils";
import {
  isSymptomMetric,
  metricOptions,
  type SymptomMetric,
} from "./trend-options";

type TrendMetricToggleProps = {
  value: SymptomMetric;
  onChange: (metric: SymptomMetric) => void;
  className?: string;
};

export function TrendMetricToggle({
  value,
  onChange,
  className,
}: TrendMetricToggleProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-2",
        className,
      )}
    >
      <span className="text-subtle-foreground ml-1 text-xs font-semibold sm:text-sm">
        نمایش:
      </span>

      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(next) => {
          if (isSymptomMetric(next)) onChange(next);
        }}
        dir="rtl"
        spacing={0}
        aria-label="نوع علامت نمایش داده شده در نمودار"
        className="rounded-full border border-white/70 bg-white/45 p-1 shadow-xs backdrop-blur-md"
      >
        {metricOptions.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            className="text-primary-800/80 hover:bg-primary-50/70 data-[state=on]:from-primary-100 data-[state=on]:to-primary-50 data-[state=on]:border-primary-300 data-[state=on]:text-primary-900 h-9 gap-1.5 rounded-full px-3 text-xs font-bold data-[state=on]:bg-linear-to-b sm:px-4 sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{ backgroundColor: option.color }}
            />
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
