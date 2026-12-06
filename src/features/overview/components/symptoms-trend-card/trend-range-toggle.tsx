import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/shared/components/ui/toggle-group";
import { isTrendRange, rangeOptions, type TrendRange } from "./trend-options";

type TrendRangeToggleProps = {
  value: TrendRange;
  onChange: (range: TrendRange) => void;
};

export function TrendRangeToggle({ value, onChange }: TrendRangeToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(next) => {
        if (isTrendRange(next)) onChange(next);
      }}
      dir="rtl"
      spacing={0}
      aria-label="بازه زمانی نمودار علائم"
      className="rounded-full border border-white/70 bg-white/45 p-1 shadow-xs backdrop-blur-md lg:p-1.5"
    >
      {rangeOptions.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="text-primary-800/80 hover:bg-primary-50/70 data-[state=on]:from-primary-500 data-[state=on]:to-primary-700 data-[state=on]:shadow-primary h-8 rounded-full border-0 px-3 text-xs font-bold data-[state=on]:bg-linear-to-b data-[state=on]:text-white data-[state=on]:hover:text-white sm:h-9 sm:px-4 lg:h-10 lg:px-5 lg:text-sm"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
