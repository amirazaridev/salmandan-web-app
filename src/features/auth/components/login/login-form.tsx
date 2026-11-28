"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { LogInIcon, UserPlusIcon } from "@hugeicons/core-free-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { loginAction, type LoginValues } from "@/features/auth/actions/login";
import { loginSchema } from "@/features/auth/schemas/login.schema";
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
import { PasswordInput } from "@/shared/ui/password-input";
import AuthSwitch from "../shared/auth-switch";
import AuthHeader from "../shared/auth-header";
import NationalCodeInput from "../shared/national-code-input";

function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      nationalCode: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginValues) {
    setServerError(null);

    const result = await loginAction(values);

    if (!result.ok) {
      if (result.errors) {
        for (const [field, message] of Object.entries(result.errors)) {
          if (field in values) {
            form.setError(field as keyof LoginValues, { message });
          }
        }
      }
      setServerError(result.message ?? "ورود انجام نشد.");
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <div className="relative w-full max-w-md">
      <GlassCard
        glass="soft"
        className="relative rounded-t-[3.5rem] px-3 py-6 shadow-xl sm:p-8"
      >
        {/* Header */}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="animate-in fade-in-0 slide-in-from-bottom-2 mt-7 space-y-4 pt-5 duration-300"
            noValidate
          >
            <AuthHeader
              title="خوش آمدید"
              description="برای ورود به سامانه، اطلاعات خود را وارد کنید."
            >
              <div className="rounded-pill bg-primary-300/70 mx-auto mt-3 h-0.5 w-28" />
            </AuthHeader>
            {/* National code */}
            <NationalCodeInput control={form.control} />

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

        <AuthSwitch
          path="/signup"
          icon={UserPlusIcon}
          text="ثبت نام در سامانه"
        />
      </GlassCard>
    </div>
  );
}

export default LoginForm;
