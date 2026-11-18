"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CreditCardIcon,
  LockPasswordIcon,
  LogInIcon,
  UserPlusIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const inputClassName =
  "h-14 rounded-4xl border-white/80 bg-white/65 ps-14 pe-5 text-base shadow-[inset_0_1px_3px_rgba(30,64,175,0.06)] placeholder:font-medium placeholder:text-foreground-strong/45 focus-visible:border-primary-300 focus-visible:ring-primary-500/15";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full max-w-md">
      <GlassCard
        glass="soft"
        className="relative rounded-t-[3.5rem] py-6 px-3 shadow-xl sm:p-8"
      >
        {/* Header */}
        <div className="mt-10 text-center">
          <h2 className="text-primary-800 text-2xl leading-tight font-bold sm:text-4xl">
            خوش آمدید
          </h2>
          <p className="text-foreground-strong/65 mt-3 text-sm font-medium">
            برای ورود به سامانه، اطلاعات خود را وارد کنید.
          </p>
          <div className="rounded-pill bg-primary-300/70 mx-auto mt-3 h-0.5 w-28" />
        </div>

        {/* Form */}
        <form className="mt-7 space-y-4" action="#">
          {/* National code */}
          <div className="relative">
            <label htmlFor="national-code" className="sr-only">
              کد ملی
            </label>
            <Input
              id="national-code"
              name="nationalCode"
              type="text"
              inputMode="numeric"
              autoComplete="username"
              placeholder="کد ملی"
              required
              className={inputClassName}
            />
            <HugeiconsIcon
              icon={CreditCardIcon}
              size={26}
              color="var(--color-primary-500)"
              strokeWidth={1.7}
              className="pointer-events-none absolute start-4.5 top-1/2 -translate-y-1/2"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              رمز عبور
            </label>
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="رمز عبور"
              required
              className={`${inputClassName} pe-14`}
            />
            <HugeiconsIcon
              icon={LockPasswordIcon}
              size={26}
              color="var(--color-primary-500)"
              strokeWidth={1.7}
              className="pointer-events-none absolute start-4.5 top-1/2 -translate-y-1/2"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
              }
              className="text-primary-600/70 hover:text-primary-700 absolute end-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-white/60"
            >
              <HugeiconsIcon
                icon={showPassword ? ViewIcon : ViewOffIcon}
                size={22}
                strokeWidth={1.8}
              />
            </button>
          </div>

          {/* Remember me / Forgot password */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <label className="text-foreground-strong/75 flex cursor-pointer items-center gap-2.5 text-xs font-medium select-none">
              <span className="relative inline-flex">
                <input
                  type="checkbox"
                  name="remember"
                  className="peer border-primary-300 checked:border-primary checked:bg-primary size-6 cursor-pointer appearance-none rounded-full border-2 bg-white/40 transition-colors"
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                >
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              مرا به خاطر بسپار
            </label>

            <Link
              href="#"
              className="text-primary-700 decoration-primary-300 hover:text-primary-800 text-sm font-medium underline underline-offset-4 transition-colors"
            >
              رمز عبور را فراموش کرده‌ام؟
            </Link>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="rounded-pill from-primary-500 via-primary-600 to-primary-700 shadow-primary hover:from-primary-600 hover:via-primary-700 hover:to-primary-800 relative mt-2 h-14 w-full border-0 bg-linear-to-b text-lg font-bold text-white transition-all active:translate-y-px"
          >
            <span className="w-full text-center">ورود به سامانه</span>
            <HugeiconsIcon
              icon={LogInIcon}
              size={30}
              strokeWidth={1.9}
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

        {/* Signup */}
        <Button
          asChild
          variant="outline"
          className="rounded-pill border-primary-400/80 text-primary-700 hover:border-primary-500 hover:text-primary-800 mt-6 h-14 w-full gap-2.5 bg-white/20 text-base font-bold hover:bg-white/40"
        >
          <Link href="/signup">
            <HugeiconsIcon icon={UserPlusIcon} size={24} strokeWidth={2} />
            ثبت نام در سامانه
          </Link>
        </Button>
      </GlassCard>
    </div>
  );
}

export default LoginForm;
