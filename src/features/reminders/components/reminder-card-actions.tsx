"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Delete02Icon,
  Loading03Icon,
  MoreHorizontalIcon,
  PencilEdit01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { cn } from "@/shared/lib/utils";

type ReminderCardActionsProps = {
  title: string;
  done: boolean;
  pending: boolean;
  onToggle: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

export function ReminderCardActions({
  title,
  done,
  pending,
  onToggle,
  onEdit,
  onDelete,
}: ReminderCardActionsProps) {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <Button
        type="button"
        variant="ghost"
        onClick={onToggle}
        disabled={pending}
        aria-pressed={done}
        aria-busy={pending}
        aria-label={
          done
            ? REMINDER_COPY.unmarkDoneLabel(title)
            : REMINDER_COPY.markDoneLabel(title)
        }
        title={done ? REMINDER_COPY.unmarkDone : REMINDER_COPY.markDone}
        className={cn(
          "size-11 shrink-0 rounded-full border-2 p-0 transition-all duration-300 sm:size-12",
          "active:scale-90 disabled:opacity-70",
          done
            ? "from-success to-success/85 hover:from-success hover:to-success/85 border-transparent bg-linear-to-b text-white shadow-[0_8px_18px_-8px_var(--color-success)]"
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
      </Button>

      {onEdit || onDelete ? (
        <DropdownMenu dir="rtl">
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              aria-label={REMINDER_COPY.reminderOptionsLabel(title)}
              title={REMINDER_COPY.reminderOptions}
              className="text-primary-500 hover:bg-primary-50 hover:text-primary-700 size-9 shrink-0 rounded-full border border-white/70 bg-white/60 p-0 shadow-xs"
            >
              <HugeiconsIcon
                icon={MoreHorizontalIcon}
                className="size-5"
                strokeWidth={2}
              />
            </Button>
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
                {REMINDER_COPY.editReminder}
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
                {REMINDER_COPY.deleteReminder}
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
    </div>
  );
}
