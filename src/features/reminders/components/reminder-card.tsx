import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  Delete02Icon,
  Loading03Icon,
  MoreHorizontalIcon,
  PencilEdit01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { GlassCard } from "@/shared/ui/glass-card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { cn } from "@/shared/lib/utils";
import type {
  Category,
  CategoryTone,
  Reminder,
} from "@/features/reminders/data/reminders";
import { formatTimeFa } from "@/features/reminders/lib/time";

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
  const tone = toneClasses[category.tone];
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
              {formatTimeFa(reminder.time)} {reminder.period}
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

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onToggle}
            disabled={pending}
            aria-pressed={done}
            aria-busy={pending}
            aria-label={
              done
                ? `لغو انجام ${reminder.title}`
                : `علامت‌گذاری ${reminder.title} به عنوان انجام‌شده`
            }
            title={done ? "لغو انجام شد" : "علامت انجام شد"}
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 outline-none sm:size-12",
              "focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:ring-offset-2",
              "active:scale-90 disabled:cursor-wait disabled:opacity-70",
              done
                ? "from-success to-success/85 border-transparent bg-linear-to-b text-white shadow-[0_8px_18px_-8px_var(--color-success)]"
                : "border-primary-300/90 text-primary-400 hover:border-primary-500 hover:bg-primary-50 hover:text-primary-600 bg-white/70 shadow-xs",
            )}
          >
            <HugeiconsIcon
              icon={pending ? Loading03Icon : Tick02Icon}
              className={cn(
                "size-5 transition-transform duration-300 sm:size-6",
                pending && "animate-spin",
                done ? "scale-100" : "scale-90",
              )}
              strokeWidth={done ? 3 : 2.2}
            />
          </button>

          {onEdit || onDelete ? (
            <DropdownMenu dir="rtl">
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={`گزینه‌های ${reminder.title}`}
                  title="گزینه‌های برنامه"
                  className="text-primary-500 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-primary-500 flex size-9 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/60 shadow-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  <HugeiconsIcon
                    icon={MoreHorizontalIcon}
                    className="size-5"
                    strokeWidth={2}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="border-primary-200/70 min-w-44 border bg-white/95 backdrop-blur-xl"
              >
                {onEdit ? (
                  <DropdownMenuItem
                    onSelect={() => onEdit()}
                    className="cursor-pointer gap-2 py-2.5 text-sm font-semibold"
                  >
                    <HugeiconsIcon
                      icon={PencilEdit01Icon}
                      className="text-primary-600 size-4"
                      strokeWidth={1.9}
                    />
                    ویرایش برنامه
                  </DropdownMenuItem>
                ) : null}
                {onDelete ? (
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => onDelete()}
                    className="cursor-pointer gap-2 py-2.5 text-sm font-semibold"
                  >
                    <HugeiconsIcon
                      icon={Delete02Icon}
                      className="size-4"
                      strokeWidth={1.9}
                    />
                    حذف برنامه
                  </DropdownMenuItem>
                ) : null}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      </div>
    </GlassCard>
  );
}
