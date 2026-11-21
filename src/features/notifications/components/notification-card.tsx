import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { GlassCard } from "@/shared/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import type {
  NotificationItem,
  NotificationTone,
} from "@/features/notifications/data/notifications";

const toneClasses: Record<
  NotificationTone,
  { surface: string; icon: string }
> = {
  blue: {
    surface: "from-primary-100/90 to-primary-50/70",
    icon: "text-primary-600",
  },
  green: {
    surface: "from-success-soft to-success/10",
    icon: "text-success",
  },
  orange: {
    surface: "from-warning-soft to-warning/10",
    icon: "text-warning",
  },
  purple: {
    surface: "from-purple-soft to-purple/10",
    icon: "text-purple",
  },
};

type NotificationCardProps = {
  item: NotificationItem;
  expanded: boolean;
  onToggle: () => void;
};

export function NotificationCard({
  item,
  expanded,
  onToggle,
}: NotificationCardProps) {
  const tone = toneClasses[item.tone];

  return (
    <GlassCard
      glass={item.read ? "soft" : "card"}
      className={cn(
        "px-3 py-4 sm:px-4",
        !item.read && "ring-primary-200/70 ring-1",
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-start gap-3 text-right"
      >
        <span
          className={cn(
            "mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-linear-to-b sm:size-12",
            tone.surface,
          )}
        >
          <HugeiconsIcon
            icon={item.icon}
            className={cn("size-5.5 sm:size-6", tone.icon)}
            strokeWidth={1.8}
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="text-subtle-foreground text-[0.68rem]">
              {item.time}
            </span>
            {!item.read ? (
              <span
                role="img"
                aria-label="نخوانده"
                className="bg-danger size-2 shrink-0 rounded-full"
              />
            ) : null}
          </span>

          <span className="text-foreground-strong mt-1 block text-sm font-bold">
            {item.title}
          </span>
          <span className="text-primary-700 mt-0.5 block text-xs font-semibold">
            {item.lead}
          </span>
          <span className="text-subtle-foreground mt-1 block text-xs leading-relaxed">
            {item.body}
          </span>

          {expanded ? (
            <span className="bg-primary-50/80 mt-2 block rounded-xl border border-white/70 p-2.5 text-[0.7rem] leading-relaxed text-primary-800">
              {item.detail}
            </span>
          ) : null}
        </span>
      </button>

      {expanded ? (
        <div className="mt-3 flex justify-end">
          <Badge variant="secondary" className="gap-1 text-[0.68rem]">
            <HugeiconsIcon icon={Tick02Icon} className="size-3" strokeWidth={2.6} />
            خوانده شد
          </Badge>
        </div>
      ) : null}
    </GlassCard>
  );
}
