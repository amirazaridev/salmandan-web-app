import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";

type ProfileInfoRowProps = {
  label: string;
  value: string;
  onEdit?: () => void;
};

export function ProfileInfoRow({ label, value, onEdit }: ProfileInfoRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="text-subtle-foreground text-xs font-semibold sm:text-sm">
          {label}
        </p>
        <p className="text-foreground wrap-break-words text-sm leading-snug font-medium sm:text-base">
          {value || "ثبت نشده"}
        </p>
      </div>

      {onEdit ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={onEdit}
          aria-label={`ویرایش ${label}`}
          className="text-primary-600 shrink-0"
        >
          <HugeiconsIcon icon={Edit02Icon} className="size-4" strokeWidth={2} />
        </Button>
      ) : null}
    </div>
  );
}
