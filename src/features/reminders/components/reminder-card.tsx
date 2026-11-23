import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import type {
  Category,
  CategoryTone,
  Reminder,
} from "@/features/reminders/data/reminders";

const toneClasses: Record<CategoryTone, { surface: string; icon: string }> = {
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
};

type ReminderCardProps = {
  reminder: Reminder;
  category: Category;
  onToggle: () => void;
  pending?: boolean;
};

export function ReminderCard({
  reminder,
  category,
  onToggle,
  pending = false,
}: ReminderCardProps) {
  const tone = toneClasses[category.tone];

  return (
    <GlassCard glass="card" className="px-3 py-4 sm:px-4">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-foreground-strong truncate text-sm font-bold sm:text-base">
              {reminder.title}
            </h3>
            <span className="bg-primary-50/85 text-primary-700 flex shrink-0 items-center gap-1 rounded-pill px-2 py-1 text-xs font-semibold">
              <HugeiconsIcon
                icon={Clock01Icon}
                className="size-3.5"
                strokeWidth={1.9}
              />
              {reminder.time} {reminder.period}
            </span>
          </div>

          <p className="text-subtle-foreground mt-1 text-xs leading-relaxed">
            {reminder.description}
          </p>

          <Button
            type="button"
            aria-pressed={reminder.done}
            aria-busy={pending}
            disabled={pending}
            onClick={onToggle}
            variant={reminder.done ? "primary" : "secondary"}
            size="xs"
            className={cn(
              "mt-3 h-10 w-full max-w-44 gap-1.5 text-xs",
              !reminder.done && "bg-white/60",
            )}
          >
            {pending
              ? "در حال ذخیره…"
              : reminder.done
                ? "انجام شد"
                : "علامت انجام شد"}
            {!pending && reminder.done ? (
              <HugeiconsIcon
                icon={Tick02Icon}
                className="size-3.5"
                strokeWidth={2.8}
              />
            ) : null}
          </Button>
        </div>

        <span
          className={cn(
            "bg-linear-to-b flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/70 shadow-xs sm:size-14",
            tone.surface,
          )}
        >
          <HugeiconsIcon
            icon={category.icon}
            className={cn("size-6 sm:size-7", tone.icon)}
            strokeWidth={1.8}
          />
        </span>
      </div>
    </GlassCard>
  );
}
