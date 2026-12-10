"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/shared/components/ui/drawer";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { useMediaQuery } from "@/shared/hooks/use-media-query";
import { formatJalaliLong } from "@/shared/lib/date";
import type { Category, Reminder } from "@/features/reminders/domain/reminders";
import type { ReminderFormPayload } from "@/features/reminders/domain/types";

import { ReminderFormBody } from "./reminder-form-body";

export type ReminderFormProps = {
  categories: Category[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dayKey: string;
  todayKey: string;
  reminder?: Reminder | null;
  onSubmit: (payload: ReminderFormPayload) => void | Promise<void>;
};

export function ReminderForm({
  categories,
  open,
  onOpenChange,
  dayKey,
  todayKey,
  reminder,
  onSubmit,
}: ReminderFormProps) {
  const isDesktop = useMediaQuery("(min-width: 40rem)");
  const isEditing = Boolean(reminder);

  const title = isEditing
    ? REMINDER_COPY.formEditTitle
    : REMINDER_COPY.formCreateTitle;

  const description = (
    <>
      {isEditing
        ? REMINDER_COPY.formEditDateLabel
        : REMINDER_COPY.formCreateDateLabel}

      <span suppressHydrationWarning className="text-primary-700 font-bold">
        {formatJalaliLong(dayKey)}
      </span>
    </>
  );

  const formBody = (
    <ReminderFormBody
      categories={categories}
      reminder={reminder}
      isEditing={isEditing}
      isToday={dayKey === todayKey}
      dayKey={dayKey}
      open={open}
      onSubmit={onSubmit}
      onCancel={() => onOpenChange(false)}
    />
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[92dvh] overflow-x-hidden overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-primary-800 text-xl font-bold">
              {title}
            </DialogTitle>

            <DialogDescription className="text-subtle-foreground text-xs">
              {description}
            </DialogDescription>
          </DialogHeader>

          {formBody}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      direction="bottom"
      shouldScaleBackground={false}
    >
      <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <DrawerHeader className="px-3 pt-0 pb-2">
            <DrawerTitle className="text-primary-800 text-xl font-bold">
              {title}
            </DrawerTitle>

            <DrawerDescription className="text-subtle-foreground mt-1 text-xs">
              {description}
            </DrawerDescription>
          </DrawerHeader>

          <div className="px-3">{formBody}</div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
