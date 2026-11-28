import { Button } from "@/shared/ui/button";
import { ReactNode } from "react";
import { SignupStep } from "../../constants";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

type Props = {
  activeStep: SignupStep;
  handleBack: () => void;
  error: string | null;
  isSubmitting: boolean;
};

export default function SignupFooterButtons({
  activeStep,
  error,
  handleBack,
  isSubmitting
}: Props): ReactNode {
  return (
    <>
      {activeStep > 1 && (
        <Button
          type="button"
          variant="secondary"
          size="full"
          onClick={handleBack}
        >
          <span className="w-full text-center">مرحله قبل</span>
        </Button>
      )}

      {error && (
        <p
          role="alert"
          className="bg-danger/10 text-danger rounded-2xl px-3 py-2 text-center text-xs font-bold"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="full"
        className="mt-2"
        disabled={isSubmitting}
      >
        <span className="w-full text-center">
          {isSubmitting
            ? "در حال ثبتنام..."
            : activeStep === 3
              ? "ثبت نام"
              : "مرحله بعد"}
        </span>
        <HugeiconsIcon
          icon={ArrowLeft01Icon}
          size={30}
          strokeWidth={1.9}
          aria-hidden="true"
          className="absolute inset-e-6 top-1/2 -translate-y-1/2"
        />
      </Button>
    </>
  );
}
