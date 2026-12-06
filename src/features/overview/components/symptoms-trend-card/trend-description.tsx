import { cn } from "@/shared/lib/utils";

type TrendDescriptionProps = {
  metricLabel: string;
  rangeLabel: string;
  missingCount: number;
  className?: string;
};

export function TrendDescription({
  metricLabel,
  rangeLabel,
  missingCount,
  className,
}: TrendDescriptionProps) {
  return (
    <div
      className={cn(
        "bg-primary-50/70 text-primary-900/80 rounded-2xl px-3 py-2.5 text-xs leading-relaxed sm:text-sm",
        className,
      )}
    >
      <p className="font-bold">
        نمودار {metricLabel} را در {rangeLabel} نشان میدهد.
      </p>
      <p>
        عدد کمتر یعنی علائم خفیفتر؛ ۰ یعنی بدون علائم و ۱۰ یعنی شدیدترین حالت.
      </p>
      {missingCount > 0 ? (
        <p className="text-subtle-foreground mt-1">
          در {missingCount} مورد از این بازه علائمی ثبت نشده، بنابراین عددی برای
          آنها نشان داده نمیشود.
        </p>
      ) : null}
    </div>
  );
}
