import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  CreditCardIcon,
  LogInIcon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";

import {
  authInputClassName,
  authSubmitButtonClassName,
} from "@/components/auth/form-styles";
import SignupSteps from "@/components/auth/signup-steps";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";

const iconClassName =
  "pointer-events-none absolute start-4.5 top-1/2 -translate-y-1/2";

const hintClassName =
  "text-foreground-strong/65 mt-2 pe-1 text-xs leading-relaxed";

function SignupForm() {
  return (
    <div className="relative mt-10 w-full max-w-md">
      {/* floating people badge above the card */}
      <div
        aria-hidden="true"
        className="text-primary-500 absolute -top-9 left-1/2 z-10 flex size-18 -translate-x-1/2 items-center justify-center rounded-3xl border border-white/70 bg-white/55 shadow-sm backdrop-blur-xl"
      >
        <HugeiconsIcon icon={UserGroupIcon} size={38} strokeWidth={2} />
      </div>

      <GlassCard
        glass="soft"
        className="relative rounded-[2.5rem] px-5 pt-16 pb-7 shadow-xl sm:px-8 sm:pt-18 sm:pb-8"
      >
        <SignupSteps activeStep={1} />

        {/* Header */}
        <div className="mt-8 text-center">
          <h2 className="text-primary-800 text-2xl leading-tight font-bold sm:text-3xl">
            اطلاعات اولیه را وارد کنید
          </h2>
          <p className="text-foreground-strong/75 mt-3 text-sm leading-relaxed font-medium">
            لطفاً کد ملی و نام و نام خانوادگی خود را وارد نمایید.
          </p>
        </div>

        {/* Form */}
        <form className="mt-7 space-y-4" action="#">
          {/* National code */}
          <div>
            <div className="relative">
              <Input
                id="signup-national-code"
                name="nationalCode"
                type="text"
                inputMode="numeric"
                autoComplete="username"
                maxLength={10}
                pattern="[0-9]{10}"
                title="کد ملی باید ۱۰ رقم باشد"
                placeholder="کد ملی"
                aria-label="کد ملی"
                aria-describedby="signup-national-code-hint"
                required
                className={authInputClassName}
              />
              <HugeiconsIcon
                icon={CreditCardIcon}
                size={26}
                color="var(--color-primary-500)"
                strokeWidth={1.7}
                aria-hidden="true"
                className={iconClassName}
              />
            </div>
            <p id="signup-national-code-hint" className={hintClassName}>
              کد ملی شما شامل ۱۰ رقم است.
            </p>
          </div>

          {/* Full name */}
          <div className="relative">
            <Input
              id="signup-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="نام و نام خانوادگی"
              aria-label="نام و نام خانوادگی"
              required
              className={authInputClassName}
            />
            <HugeiconsIcon
              icon={UserIcon}
              size={26}
              color="var(--color-primary-500)"
              strokeWidth={1.9}
              aria-hidden="true"
              className={iconClassName}
            />
          </div>

          {/* Submit */}
          <Button type="submit" className={authSubmitButtonClassName}>
            <span className="w-full text-center">مرحله بعد</span>
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={30}
              strokeWidth={1.9}
              aria-hidden="true"
              className="absolute end-6 top-1/2 -translate-y-1/2"
            />
          </Button>
        </form>

        {/* Divider */}
        <div className="mt-6 flex items-center gap-3" aria-hidden="true">
          <span className="bg-primary-200/90 h-px flex-1" />
          <span className="text-foreground-strong/55 text-sm">یا</span>
          <span className="bg-primary-200/90 h-px flex-1" />
        </div>

        {/* Login */}
        <Button
          asChild
          variant="outline"
          className="rounded-pill border-primary-400/80 text-primary-700 hover:border-primary-500 hover:text-primary-800 mt-6 h-14 w-full gap-2.5 bg-white/20 text-base font-bold hover:bg-white/40"
        >
          <Link href="/login">
            <HugeiconsIcon
              icon={LogInIcon}
              size={24}
              strokeWidth={2}
              aria-hidden="true"
            />
            ورود به حساب کاربری
          </Link>
        </Button>
      </GlassCard>
    </div>
  );
}

export default SignupForm;
