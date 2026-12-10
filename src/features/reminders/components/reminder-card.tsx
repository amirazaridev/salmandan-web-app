import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon } from "@hugeicons/core-free-icons";

import { GlassCard } from "@/shared/components/ui/glass-card";
import { CATEGORY_TONE_STYLES } from "@/shared/constants/category-tones";
import { cn } from "@/shared/lib/utils";
import type { Category, Reminder } from "@/features/reminders/domain/reminders";

import { ReminderCardActions } from "./reminder-card-actions";

type ReminderCardProps = {
  reminder: Reminder;
  category: Category;
  onToggle: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  pending?: boolean;
};

export function ReminderCard({
  reminder,
  category,
  onToggle,
  onEdit,
  onDelete,
  pending = false,
}: ReminderCardProps) {
  const tone = CATEGORY_TONE_STYLES[category.tone];
  const done = reminder.done;

  return (
    <GlassCard
      glass="card"
      className={cn(
        "px-3 py-3.5 transition-colors duration-300 sm:px-4 sm:py-4",
        done &&
          "border-success/35 from-success-soft/70 to-success/10 via-white/55",
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "xs:flex hidden size-11 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-linear-to-b shadow-xs transition-opacity sm:size-12",
            tone.surface,
            done && "opacity-80",
          )}
        >
          <HugeiconsIcon
            icon={category.icon}
            className={cn("size-5.5 sm:size-6", tone.icon)}
            strokeWidth={1.8}
          />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "text-foreground-strong truncate text-sm font-bold transition-colors sm:text-base",
                done && "text-success",
              )}
            >
              {reminder.title}
            </h3>

            <span
              className={cn(
                "rounded-pill xs:text-xs flex shrink-0 items-center gap-1 px-2 py-1 text-[12px] font-semibold transition-colors",
                done
                  ? "bg-success-soft/85 text-success"
                  : "bg-primary-50/85 text-primary-700",
              )}
            >
              <HugeiconsIcon
                icon={Clock01Icon}
                className="size-3.5"
                strokeWidth={1.9}
              />
              {reminder.time} {reminder.period}
            </span>
          </div>

          {reminder.description ? (
            <p
              className={cn(
                "text-subtle-foreground mt-1 text-xs leading-relaxed transition-colors",
                done && "text-success/75",
              )}
            >
              {reminder.description}
            </p>
          ) : null}
        </div>

        <ReminderCardActions
          title={reminder.title}
          done={done}
          pending={pending}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </GlassCard>
  );
}
