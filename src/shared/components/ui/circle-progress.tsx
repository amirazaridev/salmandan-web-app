import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/shared/lib/utils";

type CircleProgressProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
  showCheck?: boolean;
  label?: string;
  className?: string;
  trackClassName?: string;
  indicatorClassName?: string;
};

function CircleProgress({
  value,
  size = 88,
  strokeWidth = 7,
  showCheck = true,
  label,
  className,
  trackClassName,
  indicatorClassName,
}: CircleProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clampedValue / 100);
  const gradientId = "circle-progress-gradient";

  return (
    <div
      role="img"
      aria-label={label ?? `${clampedValue} درصد تکمیل شده`}
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-hidden="true"
        className="-rotate-90"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3dd6b3" />
            <stop offset="55%" stopColor="#16b598" />
            <stop offset="100%" stopColor="#0d9f83" />
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--color-primary-100)"
          strokeWidth={strokeWidth}
          className={cn("opacity-80", trackClassName)}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn(
            "circle-progress-ring drop-shadow-[0_2px_4px_rgb(13_159_131/0.25)]",
            indicatorClassName,
          )}
          style={
            {
              "--circle-circumference": circumference,
              "--circle-offset": offset,
            } as React.CSSProperties
          }
        />
      </svg>

      <span className="text-foreground-strong absolute inset-0 flex items-center justify-center text-xl font-bold">
        {clampedValue}
        <span className="text-primary-700/80 text-sm font-semibold">٪</span>
      </span>

      {showCheck && (
        <span className="bg-success ring-background absolute right-0 bottom-0 flex size-6 items-center justify-center rounded-full text-white shadow-md ring-2">
          <HugeiconsIcon
            icon={Tick02Icon}
            className="size-3.5"
            strokeWidth={3}
          />
        </span>
      )}
    </div>
  );
}

export { CircleProgress };
