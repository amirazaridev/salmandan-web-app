import {
  SIGNUP_STEPS,
  type SignupStep,
} from "@/features/auth/lib/signup-steps";
import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

type Props = {
  activeStep?: number;
  onStepChange?: (step: SignupStep) => void;
};

export default function SignupSteps({ activeStep = 1, onStepChange }: Props) {
  const progressWidth = ((activeStep - 1) / (SIGNUP_STEPS.length - 1)) * 66.666;

  return (
    <nav aria-label="مراحل ثبت نام" className="w-full">
      <div className="mb-3 flex justify-center">
        <p className="border-primary-200/60 text-primary-700/85 rounded-pill border bg-white/45 px-3 py-1 text-xs font-bold">
          مرحله{" "}
          <span className="text-primary-800 transition-colors duration-300">
            {activeStep}
          </span>{" "}
          از {SIGNUP_STEPS.length}
        </p>
      </div>

      <div className="relative w-full">
        <div
          aria-hidden="true"
          className="bg-primary-300/70 rounded-pill absolute top-5 right-[16.666%] left-[16.666%] h-0.5"
        />
        <div
          aria-hidden="true"
          className="bg-primary-600 rounded-pill absolute top-5 right-[16.666%] h-0.5 transition-[width] duration-500 ease-out"
          style={{ width: `${progressWidth}%` }}
        />

        <ol className="relative flex w-full items-start justify-between">
          {SIGNUP_STEPS.map(({ step, label }) => {
            const isActive = step === activeStep;
            const isDone = step < activeStep;
            const isHighlighted = isActive || isDone;
            const canGoBack = isDone && !!onStepChange;

            const content: ReactNode = (
              <>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-full border text-sm font-bold shadow-xs transition-all duration-300 ease-out",
                    isHighlighted
                      ? "border-primary-600 bg-primary-600 shadow-primary scale-105 text-white"
                      : "bg-primary-200/70 text-primary-700 border-white/80",
                  )}
                >
                  {step}
                </span>
                <span
                  className={cn(
                    "text-center text-xs leading-tight font-semibold transition-colors duration-300 sm:text-sm",
                    isActive
                      ? "text-primary-800 font-bold"
                      : "text-primary-700/70",
                  )}
                >
                  {label}
                  {isActive && <span className="sr-only"> (مرحله فعلی)</span>}
                </span>
              </>
            );

            return (
              <li
                key={step}
                aria-current={isActive ? "step" : undefined}
                className="w-1/3"
              >
                {canGoBack ? (
                  <button
                    type="button"
                    onClick={() => onStepChange?.(step)}
                    aria-label={`بازگشت به مرحله ${step}: ${label}`}
                    className="focus-visible:ring-ring/50 flex w-full cursor-pointer flex-col items-center gap-2.5 rounded-lg transition-opacity outline-none hover:opacity-80 focus-visible:ring-2"
                  >
                    {content}
                  </button>
                ) : (
                  <div className="flex w-full flex-col items-center gap-2.5">
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
