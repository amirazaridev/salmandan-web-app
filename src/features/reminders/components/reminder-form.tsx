"use client";

import { useSyncExternalStore } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { cn } from "@/shared/lib/utils";
import { formatJalaliLong } from "@/shared/lib/date";
import { CATEGORY_TONE_STYLES } from "@/shared/constants/category-tones";
import type {
  Category,
  CategoryId,
  Reminder,
} from "@/features/reminders/domain/reminders";
import {
  reminderFormSchema,
  type ReminderFormValues,
} from "@/features/reminders/schemas/reminder.schema";
import {
  formatTimeValue,
  parseTimeValue,
  periodFromHour,
} from "@/shared/lib/time";

const DESKTOP_MEDIA_QUERY = "(min-width: 40rem)";

export type ReminderFormPayload = {
  title: string;
  description: string;
  category: CategoryId;
  hour: number;
  minute: number;
};

type ReminderFormProps = {
  categories: Category[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dayKey: string;
  reminder?: Reminder | null;
  onSubmit: (payload: ReminderFormPayload) => void;
};

function subscribeToDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);

  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    () => false,
  );
}

function getDefaultValues(
  reminder: Reminder | null | undefined,
  defaultCategory: string,
): ReminderFormValues {
  if (reminder) {
    const { hour, minute } = parseTimeValue(reminder.time);

    return {
      title: reminder.title,
      description: reminder.description,
      category: reminder.category,
      hour: String(hour),
      minute: String(minute),
    };
  }

  return {
    title: "",
    description: "",
    category: defaultCategory,
    hour: "8",
    minute: "0",
  };
}

function clampTimeInput(value: string, max: number) {
  if (value.trim() === "") return;

  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return;

  return String(Math.min(max, Math.max(0, Math.trunc(parsed))));
}

function ReminderFormBody({
  categories,
  defaultCategory,
  reminder,
  isEditing,
  onSubmit,
  onCancel,
}: {
  categories: Category[];
  defaultCategory: string;
  reminder?: Reminder | null;
  isEditing: boolean;
  onSubmit: (payload: ReminderFormPayload) => void;
  onCancel: () => void;
}) {
  const form = useForm<ReminderFormValues>({
    resolver: zodResolver(reminderFormSchema),
    defaultValues: getDefaultValues(reminder, defaultCategory),
  });

  const hourValue = useWatch({ control: form.control, name: "hour" });
  const minuteValue = useWatch({ control: form.control, name: "minute" });
  const parsedHour = Number(hourValue);
  const parsedMinute = Number(minuteValue);
  const hasValidTime =
    hourValue.trim() !== "" &&
    minuteValue.trim() !== "" &&
    Number.isFinite(parsedHour) &&
    parsedHour >= 0 &&
    parsedHour <= 23 &&
    Number.isFinite(parsedMinute) &&
    parsedMinute >= 0 &&
    parsedMinute <= 59;
  const previewTime = hasValidTime
    ? formatTimeValue(parsedHour, parsedMinute)
    : null;
  const period = hasValidTime ? periodFromHour(parsedHour) : null;
  const timeError =
    form.formState.errors.hour?.message ??
    form.formState.errors.minute?.message;
  const categoryError = form.formState.errors.category?.message;

  const handleValid = (values: ReminderFormValues) => {
    onSubmit({
      title: values.title.trim(),
      description: values.description?.trim() ?? "",
      category: values.category,
      hour: Number(values.hour),
      minute: Number(values.minute),
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleValid)}
        className="flex flex-col gap-5"
        noValidate
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground-strong">
                نام برنامه
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="مثلاً: قرص فشار خون"
                  autoComplete="off"
                  className="h-12 rounded-2xl border-white/80 bg-white/80 px-4 text-base shadow-xs"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Controller
          control={form.control}
          name="category"
          render={({ field }) => (
            <fieldset>
              <legend className="text-foreground-strong mb-2 text-sm font-medium">
                دسته‌بندی برنامه
              </legend>
              <div
                role="radiogroup"
                aria-label="دسته‌بندی برنامه"
                aria-invalid={Boolean(categoryError)}
                className="grid grid-cols-3 gap-2"
              >
                {categories.map((category) => {
                  const selected = field.value === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => field.onChange(category.id)}
                      className={cn(
                        "flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-2 text-xs font-bold transition-all duration-300 outline-none active:scale-95",
                        "focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:ring-offset-2",
                        selected
                          ? "border-primary-500 from-primary-500 via-primary-600 to-primary-700 shadow-primary bg-linear-to-b text-white"
                          : "text-primary-700 hover:border-primary-300 border-white/80 bg-white/70 hover:bg-white",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-9 items-center justify-center rounded-full",
                          selected
                            ? "bg-white/20"
                            : CATEGORY_TONE_STYLES[category.tone].formIcon,
                        )}
                      >
                        <HugeiconsIcon
                          icon={category.icon}
                          className="size-5"
                          strokeWidth={1.8}
                        />
                      </span>
                      {category.label}
                    </button>
                  );
                })}
              </div>
              {categoryError ? (
                <p
                  role="alert"
                  className="text-destructive mt-2 text-xs font-medium"
                >
                  {categoryError}
                </p>
              ) : null}
            </fieldset>
          )}
        />

        <fieldset>
          <legend className="text-foreground-strong mb-2 flex items-center gap-1.5 text-sm font-medium">
            <HugeiconsIcon
              icon={Clock01Icon}
              className="text-primary-600 size-4"
              strokeWidth={1.8}
            />
            زمان انجام برنامه
          </legend>

          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="reminder-minute"
                className="text-subtle-foreground text-xs"
              >
                دقیقه
              </Label>
              <Controller
                control={form.control}
                name="minute"
                render={({ field }) => (
                  <Input
                    id="reminder-minute"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={59}
                    name={field.name}
                    ref={field.ref}
                    value={field.value}
                    onChange={(event) => field.onChange(event.target.value)}
                    onBlur={() => {
                      field.onBlur();
                      const clamped = clampTimeInput(field.value, 59);
                      if (clamped !== undefined && clamped !== field.value) {
                        field.onChange(clamped);
                      }
                    }}
                    aria-invalid={Boolean(form.formState.errors.minute)}
                    className="h-12 [appearance:textfield] rounded-2xl border-white/80 bg-white/80 px-2 text-center text-lg font-bold shadow-xs [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                )}
              />
            </div>

            <span
              aria-hidden="true"
              className="text-subtle-foreground pb-2.5 text-xl font-bold"
            >
              :
            </span>

            <div className="space-y-1.5">
              <Label
                htmlFor="reminder-hour"
                className="text-subtle-foreground text-xs"
              >
                ساعت
              </Label>
              <Controller
                control={form.control}
                name="hour"
                render={({ field }) => (
                  <Input
                    id="reminder-hour"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={23}
                    name={field.name}
                    ref={field.ref}
                    value={field.value}
                    onChange={(event) => field.onChange(event.target.value)}
                    onBlur={() => {
                      field.onBlur();
                      const clamped = clampTimeInput(field.value, 23);
                      if (clamped !== undefined && clamped !== field.value) {
                        field.onChange(clamped);
                      }
                    }}
                    aria-invalid={Boolean(form.formState.errors.hour)}
                    className="h-12 [appearance:textfield] rounded-2xl border-white/80 bg-white/80 px-2 text-center text-lg font-bold shadow-xs [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                )}
              />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-subtle-foreground text-[11px]">
              ساعت ۰ تا ۲۳ و دقیقه ۰ تا ۵۹
            </p>
            {previewTime && period ? (
              <span className="bg-primary-50 text-primary-700 rounded-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="size-3.5"
                  strokeWidth={1.9}
                />
                {previewTime} {period}
              </span>
            ) : null}
          </div>

          {timeError ? (
            <p
              role="alert"
              className="text-destructive mt-2 text-xs font-medium"
            >
              {timeError}
            </p>
          ) : null}
        </fieldset>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground-strong">
                توضیحات{" "}
                <span className="text-subtle-foreground font-normal">
                  (اختیاری)
                </span>
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={3}
                  placeholder="مثلاً: یک قرص بعد از ناهار همراه با آب"
                  className="rounded-2xl border-white/80 bg-white/80 px-4 py-3 text-base shadow-xs"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            size="full"
            className="h-20 flex-1 py-2 text-sm"
            onClick={onCancel}
          >
            انصراف
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="full"
            className="h-15 flex-1 py-2 text-sm"
            disabled={form.formState.isSubmitting}
          >
            <HugeiconsIcon
              icon={isEditing ? Tick02Icon : Add01Icon}
              className="size-5"
              strokeWidth={2.2}
            />
            {isEditing ? "ذخیره تغییرات" : "ثبت برنامه"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function ReminderForm({
  categories,
  open,
  onOpenChange,
  dayKey,
  reminder,
  onSubmit,
}: ReminderFormProps) {
  const isDesktop = useIsDesktop();
  const isEditing = Boolean(reminder);
  const title = isEditing ? "ویرایش برنامه" : "افزودن برنامه";
  const description = (
    <>
      {isEditing ? "تاریخ برنامه: " : "برنامه برای "}
      <span suppressHydrationWarning className="text-primary-700 font-bold">
        {formatJalaliLong(dayKey)}
      </span>
    </>
  );
  const body = (
    <ReminderFormBody
      categories={categories}
      defaultCategory={categories[0]?.id ?? ""}
      reminder={reminder}
      isEditing={isEditing}
      onSubmit={onSubmit}
      onCancel={() => onOpenChange(false)}
    />
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-primary-800 text-xl font-bold">
              {title}
            </DialogTitle>
            <DialogDescription className="text-subtle-foreground text-xs">
              {description}
            </DialogDescription>
          </DialogHeader>
          {body}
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
          <div className="px-3">{body}</div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
