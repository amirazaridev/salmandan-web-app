import { cn } from "@/shared/lib/utils";

const steps = [
  { step: 1, label: "اطلاعات پایه" },
  { step: 2, label: "رمز عبور" },
  { step: 3, label: "تکمیل اطلاعات" },
] as const;

const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toPersianNumber(value: number) {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

type Props = {
  activeStep?: number;
};

export default function SignupSteps({ activeStep = 1 }: Props) {
  return (
    <nav aria-label="مراحل ثبت نام" className="w-full">
      <div className="mb-4 flex justify-center">
        <p className="rounded-pill border-primary-200/60 text-primary-700/85 border bg-white/45 px-3 py-1 text-xs font-bold">
          مرحله{" "}
          <span className="text-primary-800">
            {toPersianNumber(activeStep)}
          </span>{" "}
          از {toPersianNumber(steps.length)}
        </p>
      </div>

      <div className="relative w-full">
        {/* connector line behind the step circles */}
        <div
          aria-hidden="true"
          className="bg-primary-300/70 rounded-pill absolute top-5 right-[16.666%] left-[16.666%] h-0.5"
        />

        <ol className="relative flex w-full items-start justify-between">
          {steps.map(({ step, label }) => {
            const isActive = step === activeStep;
            const isDone = step < activeStep;
            const isHighlighted = isActive || isDone;

            return (
              <li
                key={step}
                aria-current={isActive ? "step" : undefined}
                className="flex w-1/3 flex-col items-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-full border text-sm font-bold shadow-xs transition-colors",
                    isHighlighted
                      ? "border-primary-600 bg-primary-600 shadow-primary text-white"
                      : "bg-primary-200/70 text-primary-700 border-white/80",
                  )}
                >
                  {toPersianNumber(step)}
                </span>
                <span
                  className={cn(
                    "text-center text-xs leading-tight font-semibold sm:text-sm",
                    isActive
                      ? "text-primary-800 font-bold"
                      : "text-primary-700/70",
                  )}
                >
                  {label}
                  {isActive && <span className="sr-only"> (مرحله فعلی)</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
