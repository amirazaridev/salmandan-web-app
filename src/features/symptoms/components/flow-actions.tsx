import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";

type FlowActionsProps = {
  onBack: () => void;
  onNext: () => void;
  backDisabled: boolean;
  nextDisabled: boolean;
};

export function FlowActions({
  onBack,
  onNext,
  backDisabled,
  nextDisabled,
}: FlowActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 pt-1">
      <Button
        type="button"
        variant="secondary"
        size="full"
        onClick={onBack}
        disabled={backDisabled}
        className="h-12 gap-1.5 text-sm lg:h-14 lg:text-base"
      >
        بازگشت
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          className="size-4"
          strokeWidth={2}
        />
      </Button>

      <Button
        type="button"
        variant="primary"
        size="full"
        onClick={onNext}
        disabled={nextDisabled}
        className="h-12 gap-1.5 text-sm lg:h-14 lg:text-base"
      >
        مرحله بعد
        <HugeiconsIcon
          icon={ArrowLeft01Icon}
          className="size-4"
          strokeWidth={2}
        />
      </Button>
    </div>
  );
}
