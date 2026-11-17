"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CreditCardIcon,
  LockPasswordIcon,
  Login02Icon,
  UserPlusIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";

function LoginForm() {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <GlassCard className="w-full max-w-md rounded-4xl p-6 sm:p-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-primary-700 text-3xl font-bold">خوش آمدید</h2>
        <p className="text-subtle-foreground mt-2 text-sm">
          برای ورود به سامانه، اطلاعات خود را وارد کنید.
        </p>
        <div className="rounded-pill bg-primary-200 mx-auto mt-4 h-1 w-16" />
      </div>

      {/* Form */}
      <form className="mt-8 space-y-5" action="#">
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
            className="h-14 ps-14 text-base"
          />
          <HugeiconsIcon
            icon={CreditCardIcon}
            size={26}
            color="var(--color-primary-500)"
            strokeWidth={1.8}
            className="pointer-events-none absolute inset-s-4 top-1/2 -translate-y-1/2"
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
            className="h-14 ps-14 pe-14 text-base"
          />
          <HugeiconsIcon
            icon={LockPasswordIcon}
            size={26}
            color="var(--color-primary-500)"
            strokeWidth={1.8}
            className="pointer-events-none absolute inset-s-4 top-1/2 -translate-y-1/2"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="text-subtle-foreground hover:bg-primary-soft hover:text-primary-600 absolute inset-e-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
          >
            <HugeiconsIcon
              icon={showPassword ? ViewOffIcon : ViewIcon}
              size={22}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* Remember me / Forgot password */}
        <div className="flex items-center justify-between gap-3 text-xs">
          <label className="text-subtle-foreground flex cursor-pointer items-center gap-2 select-none">
            <input
              type="checkbox"
              name="remember"
              className="border-border-strong checked:border-primary checked:bg-primary checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%2220 6 9 17 4 12%22/></svg>')] size-5 cursor-pointer appearance-none rounded-md border bg-white transition-colors checked:bg-size-[14px] checked:bg-center checked:bg-no-repeat"
            />
            مرا به خاطر بسپار
          </label>

          <Link
            href="#"
            className="text-primary-600 decoration-primary-300 hover:text-primary-700 font-medium underline underline-offset-4 transition-colors"
          >
            رمز عبور را فراموش کرده‌ام؟
          </Link>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          className="rounded-pill shadow-primary hover:bg-primary-hover h-14 w-full text-lg font-bold"
        >
          ورود به سامانه
          <HugeiconsIcon
            icon={Login02Icon}
            size={24}
            strokeWidth={1.8}
            data-icon="inline-end"
          />
        </Button>
      </form>

      {/* Divider */}
      <div className="mt-6 flex items-center gap-3" aria-hidden="true">
        <span className="bg-divider h-px flex-1" />
        <span className="text-subtle-foreground text-sm">یا</span>
        <span className="bg-divider h-px flex-1" />
      </div>

      {/* Signup */}
      <Button
        asChild
        variant="outline"
        className={cn(
          "rounded-pill border-primary-300 text-primary-600 hover:border-primary-400 hover:text-primary-700 mt-6 h-14 w-full text-base font-bold",
        )}
      >
        <Link href="/signup">
          <HugeiconsIcon
            icon={UserPlusIcon}
            size={22}
            strokeWidth={1.8}
            data-icon="inline-start"
          />
          ثبت نام در سامانه
        </Link>
      </Button>
    </GlassCard>
  );
}

export default LoginForm;
