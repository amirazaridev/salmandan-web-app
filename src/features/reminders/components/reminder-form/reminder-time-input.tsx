"use client";

import { Controller, type UseFormReturn } from "react-hook-form";

import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { toAsciiDigits } from "@/shared/lib/utils";
import type { ReminderFormValues } from "@/features/reminders/schemas/reminder.schema";

type ReminderTimeInputProps = {
  form: UseFormReturn<ReminderFormValues>;
  name: "hour" | "minute";
  id: string;
  label: string;
  max: number;
};

const TIME_INPUT_CLASSNAME =
  "h-12 rounded-2xl border-white/80 bg-white/80 px-2 text-center text-lg font-bold shadow-xs";

function toClockDigits(value: string): string {
  return toAsciiDigits(value).replace(/\D/g, "").slice(0, 2);
}

function clampTimeInput(value: string, max: number): string | null {
  const normalized = toAsciiDigits(value).trim();
  if (normalized === "") return null;

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) return null;

  return String(Math.min(max, Math.max(0, Math.trunc(parsed))));
}

export function ReminderTimeInput({
  form,
  name,
  id,
  label,
  max,
}: ReminderTimeInputProps) {
  const errorId = `${id}-error`;

  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="space-y-1.5">
          <Label htmlFor={id} className="text-subtle-foreground text-xs">
            {label}
          </Label>

          <Input
            id={id}
            name={field.name}
            ref={field.ref}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={2}
            value={field.value}
            onChange={(event) =>
              field.onChange(toClockDigits(event.target.value))
            }
            onBlur={() => {
              field.onBlur();

              const clamped = clampTimeInput(field.value, max);

              if (clamped !== null && clamped !== field.value) {
                field.onChange(clamped);
              }
            }}
            aria-invalid={fieldState.invalid}
            aria-describedby={fieldState.error ? errorId : undefined}
            className={TIME_INPUT_CLASSNAME}
          />

          {fieldState.error?.message ? (
            <p
              id={errorId}
              role="alert"
              className="text-destructive text-xs font-medium"
            >
              {fieldState.error.message}
            </p>
          ) : null}
        </div>
      )}
    />
  );
}
