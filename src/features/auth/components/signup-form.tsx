"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  CreditCardIcon,
  LogInIcon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import SignupSteps from "@/features/auth/components/signup-steps";
import { Button } from "@/shared/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { GlassCard } from "@/shared/ui/glass-card";
import { Input } from "@/shared/ui/input";

const signupSchema = z.object({
  nationalCode: z
    .string()
    .min(1, "کد ملی را وارد کنید.")
    .regex(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد."),
  fullName: z.string().min(1, "نام و نام خانوادگی را وارد کنید."),
});

type SignupValues = z.infer<typeof signupSchema>;

const iconClassName =
  "pointer-events-none absolute start-4.5 top-1/2 -translate-y-1/2";

const hintClassName =
  "text-foreground-strong/65 mt-2 pe-1 text-xs leading-relaxed";

function SignupForm() {
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      nationalCode: "",
      fullName: "",
    },
  });

  function onSubmit(values: SignupValues) {
    // TODO: store the details and move to the next signup step.
    void values;
  }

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
                        maxLength={10}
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
                      aria-hidden="true"
                      className={iconClassName}
                    />
                  </div>
                  <FormDescription className={hintClassName}>
                    کد ملی شما شامل ۱۰ رقم است.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Full name */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">نام و نام خانوادگی</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        autoComplete="name"
                        placeholder="نام و نام خانوادگی"
                        variant="textPrimary"
                        size="full"
                      />
                    </FormControl>
                    <HugeiconsIcon
                      icon={UserIcon}
                      size={26}
                      color="var(--color-primary-500)"
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className={iconClassName}
                    />
                  </div>
                  <FormMessage />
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
        </Form>

        {/* Divider */}
        <div className="mt-6 flex items-center gap-3" aria-hidden="true">
          <span className="bg-primary-200/90 h-px flex-1" />
          <span className="text-foreground-strong/55 text-sm">یا</span>
          <span className="bg-primary-200/90 h-px flex-1" />
        </div>

        {/* Login */}
        <Button asChild variant="secondary" size="full" className="mt-6">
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
