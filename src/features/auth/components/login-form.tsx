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
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/shared/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { GlassCard } from "@/shared/ui/glass-card";
import { Input, passwordPrimaryClassName } from "@/shared/ui/input";

const loginSchema = z.object({
  nationalCode: z
    .string()
    .min(1, "کد ملی را وارد کنید.")
    .regex(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد."),
  password: z.string().min(1, "رمز عبور را وارد کنید."),
  remember: z.boolean(),
});

type LoginValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      nationalCode: "",
      password: "",
      remember: false,
    },
  });

  function onSubmit(values: LoginValues) {
    // TODO: send the credentials to the authentication API.
    void values;
  }

  return (
    <div className="relative w-full max-w-md">
      <GlassCard
        glass="soft"
        className="relative rounded-t-[3.5rem] px-3 py-6 shadow-xl sm:p-8"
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
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-7 space-y-4"
            noValidate
          >
            {/* National code */}
            <FormField
              control={form.control}
              name="nationalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">کد ملی</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        placeholder="کد ملی"
                        variant="textPrimary"
                        size="full"
                      />
                    </FormControl>
                    <HugeiconsIcon
                      icon={CreditCardIcon}
                      size={26}
                      color="var(--color-primary-500)"
                      strokeWidth={1.7}
                      className="pointer-events-none absolute inset-s-4.5 top-1/2 -translate-y-1/2"
                    />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">رمز عبور</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="رمز عبور"
                        variant="passwordPrimary"
                        size="full"
                      />
                    </FormControl>
                    <HugeiconsIcon
                      icon={LockPasswordIcon}
                      size={26}
                      color="var(--color-primary-500)"
                      strokeWidth={1.7}
                      className="pointer-events-none absolute inset-s-4.5 top-1/2 -translate-y-1/2"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                      }
                      className={passwordPrimaryClassName}
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewIcon : ViewOffIcon}
                        size={22}
                        strokeWidth={1.8}
                      />
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Remember me / Forgot password */}
            <FormField
              control={form.control}
              name="remember"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between gap-3 space-y-0 pt-1">
                  <label className="text-foreground-strong/75 flex cursor-pointer items-center gap-2.5 text-xs font-medium select-none">
                    <span className="relative inline-flex">
                      <FormControl>
                        <input
                          type="checkbox"
                          ref={field.ref}
                          name={field.name}
                          checked={field.value}
                          onBlur={field.onBlur}
                          onChange={(event) =>
                            field.onChange(event.target.checked)
                          }
                          className="peer border-primary-300 checked:border-primary checked:bg-primary size-6 cursor-pointer appearance-none rounded-full border-2 bg-white/40 transition-colors"
                        />
                      </FormControl>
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
                    رمز عبور را فراموش کردهام؟
                  </Link>
                </FormItem>
              )}
            />

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="full"
              className="mt-2"
            >
              <span className="w-full text-center">ورود به سامانه</span>
              <HugeiconsIcon
                icon={LogInIcon}
                size={30}
                strokeWidth={1.9}
                className="absolute inset-e-6 top-1/2 -translate-y-1/2"
              />
            </Button>
          </form>
        </Form>

        {/* Divider */}
        <div className="mt-6 flex items-center gap-3" aria-hidden="true">
          <span className="bg-primary-200/90 h-px flex-1" />
          <span className="text-foreground-strong/55 text-sm">یا</span>
          <span className="bg-primary-200/90 h-px flex-1" />
        </div>

        {/* Signup */}
        <Button asChild variant="secondary" size="full" className="mt-6">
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
