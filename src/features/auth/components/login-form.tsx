"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CreditCardIcon,
  LogInIcon,
  UserPlusIcon,
} from "@hugeicons/core-free-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { GlassCard } from "@/shared/ui/glass-card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/ui/input-group";
import { PasswordInput } from "@/shared/ui/password-input";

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
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      nationalCode: "",
      password: "",
      remember: false,
    },
  });

  async function onSubmit(values: LoginValues) {
    setServerError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok) {
        if (payload.errors) {
          for (const [field, messages] of Object.entries(payload.errors)) {
            if (field in values) {
              form.setError(field as keyof LoginValues, {
                message: messages?.[0] ?? "مقدار این فیلد معتبر نیست.",
              });
            }
          }
        }
        setServerError(payload.message ?? "ورود با موفقیت انجام نشد.");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setServerError("ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.");
    }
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
                  <InputGroup variant="primary">
                    <InputGroupAddon align="inline-start">
                      <HugeiconsIcon icon={CreditCardIcon} className="size-5" />
                    </InputGroupAddon>
                    <FormControl>
                      <InputGroupInput
                        {...field}
                        variant="primary"
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        placeholder="کد ملی"
                      />
                    </FormControl>
                  </InputGroup>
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
                  <FormControl>
                    <PasswordInput
                      {...field}
                      autoComplete="current-password"
                      placeholder="رمز عبور"
                    />
                  </FormControl>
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
                  <div className="flex items-center gap-2.5">
                    <FormControl>
                      <Checkbox
                        ref={field.ref}
                        name={field.name}
                        checked={field.value}
                        onBlur={field.onBlur}
                        onCheckedChange={(checked) =>
                          field.onChange(checked === true)
                        }
                      />
                    </FormControl>
                    <FormLabel className="text-foreground-strong/75 cursor-pointer text-xs font-medium select-none">
                      مرا به خاطر بسپار
                    </FormLabel>
                  </div>

                  <Link
                    href="#"
                    className="text-primary-700 hover:text-primary-800 text-xs font-medium transition-colors"
                  >
                    رمز عبور را فراموش کرده ام؟
                  </Link>
                </FormItem>
              )}
            />

            {serverError && (
              <p
                role="alert"
                className="bg-danger/10 text-danger rounded-2xl px-3 py-2 text-center text-xs font-bold"
              >
                {serverError}
              </p>
            )}

            {process.env.NODE_ENV !== "production" && (
              <p className="text-subtle-foreground text-center text-[11px]">
                کاربر آزمایشی: <span dir="ltr">1234567891 / password</span>
              </p>
            )}

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="full"
              className="mt-2"
              disabled={form.formState.isSubmitting}
            >
              <span className="w-full text-center">
                {form.formState.isSubmitting
                  ? "در حال ورود..."
                  : "ورود به سامانه"}
              </span>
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
        <div className="mt-4 flex items-center gap-3" aria-hidden="true">
          <span className="bg-primary-200/90 h-px flex-1" />
          <span className="text-foreground-strong/55 text-sm">یا</span>
          <span className="bg-primary-200/90 h-px flex-1" />
        </div>

        {/* Signup */}
        <Button asChild variant="secondary" size="full" className="mt-4">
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
