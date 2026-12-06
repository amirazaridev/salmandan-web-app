import { cn } from "@/shared/lib/utils";

export function CarouselDots({
  labels,
  selectedIndex,
  onSelect,
  className,
}: {
  labels: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center gap-1.5", className)}>
      {labels.map((label, index) => {
        const isSelected = index === selectedIndex;

        return (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-current={isSelected ? "true" : undefined}
            onClick={() => onSelect(index)}
            className="group rounded-pill focus-visible:ring-primary-500 flex h-9 min-w-9 items-center justify-center focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span
              className={cn(
                "rounded-pill ease-standard block h-2 transition-all duration-300",
                isSelected
                  ? "bg-primary-600 w-6"
                  : "bg-primary-200 group-hover:bg-primary-300 w-2",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
