import { Button } from "@/shared/components/ui/button";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function MarkAsReadFooter({
  completed,
  isSaving,
  onComplete,
}: {
  completed: boolean;
  isSaving: boolean;
  onComplete: () => void;
}) {
  return (
    <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/70 pt-5 text-center">
      <p className="text-subtle-foreground text-xs">
        {completed
          ? "این مقاله را کامل خوانده‌اید."
          : "به پایان مقاله رسیدید؛ مطالعه را ثبت کنید."}
      </p>

      <Button
        type="button"
        variant="success"
        size="sm"
        onClick={onComplete}
        disabled={completed || isSaving}
        className="h-10 gap-1.5 px-4"
      >
        <HugeiconsIcon icon={Tick02Icon} className="size-4" strokeWidth={2.6} />
        {completed ? "مقاله خوانده شد" : "مقاله را خوانده‌ام"}
      </Button>

      {isSaving && (
        <span className="text-subtle-foreground text-xs">در حال ذخیره...</span>
      )}
    </div>
  );
}
