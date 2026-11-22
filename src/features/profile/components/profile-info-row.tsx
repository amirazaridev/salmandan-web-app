import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon } from "@hugeicons/core-free-icons";

import type { ProfileField } from "@/features/profile/data/profile-data";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

type ProfileInfoRowProps = {
  field: ProfileField;
  value: string;
  editing: boolean;
  onChange: (value: string) => void;
  onRequestEdit?: () => void;
};

export function ProfileInfoRow({
  field,
  value,
  editing,
  onChange,
  onRequestEdit,
}: ProfileInfoRowProps) {
  const inputId = `profile-field-${field.key}`;
  const displayValue =
    field.options?.find((option) => option.value === value)?.label ?? value;

  if (editing && !field.readOnly) {
    return (
      <div className="space-y-1.5 px-4 py-3 sm:px-5">
        <label
          htmlFor={inputId}
          className="text-subtle-foreground text-xs font-semibold sm:text-sm"
        >
          {field.label}
        </label>

        {field.type === "select" ? (
          <Select value={value} onValueChange={onChange}>
            <SelectTrigger
              id={inputId}
              variant="primary"
              className="h-10 w-full"
            >
              <SelectValue placeholder={`انتخاب ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            id={inputId}
            type={field.type === "number" ? "number" : "text"}
            min={field.type === "number" ? 1 : undefined}
            max={field.type === "number" ? 120 : undefined}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="h-10"
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="text-subtle-foreground text-xs font-semibold sm:text-sm">
          {field.label}
        </p>
        <p className="text-foreground text-sm leading-snug font-medium wrap-break-words sm:text-base">
          {displayValue || "ثبت نشده"}
        </p>
      </div>

      {onRequestEdit && !field.readOnly ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={onRequestEdit}
          aria-label={`ویرایش ${field.label}`}
          className="text-primary-600 shrink-0"
        >
          <HugeiconsIcon icon={Edit02Icon} className="size-4" strokeWidth={2} />
        </Button>
      ) : null}
    </div>
  );
}
