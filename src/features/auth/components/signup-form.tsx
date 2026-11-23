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
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";

import { registerAction } from "@/features/auth/actions/register";
import SignupDetailsStep from "@/features/auth/components/signup-details-step";
import SignupPasswordStep from "@/features/auth/components/signup-password-step";
import SignupSteps from "@/features/auth/components/signup-steps";
import { SIGNUP_STEPS, type SignupStep } from "@/features/auth/lib/signup-steps";
import {
  signupSchema,
  stepOneSchema,
  stepThreeSchema,
  stepTwoSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/ui/input-group";
import { useRouter } from "next/navigation";

// Each step validates only its own fields, so empty later steps can't block it.
const stepResolvers: Record<SignupStep, Resolver<SignupValues>> = {
  1: zodResolver(stepOneSchema) as unknown as Resolver<SignupValues>,
  2: zodResolver(stepTwoSchema) as unknown as Resolver<SignupValues>,
  3: zodResolver(stepThreeSchema) as unknown as Resolver<SignupValues>,
};

function SignupForm() {
  const [activeStep, setActiveStep] = useState<SignupStep>(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<SignupValues>({
    resolver: stepResolvers[activeStep],
    defaultValues: {
      nationalCode: "",
      fullName: "",
      password: "",
      passwordConfirmation: "",
      age: "",
      gender: "",
      cancerType: "",
      treatmentStage: "",
    },
  });

  async function handleNext() {
    setServerError(null);

    if (activeStep === 1) {
      setActiveStep(2);
      return;
    }
    if (activeStep === 2) {
      setActiveStep(3);
      return;
    }

    /**
     * Each step uses its own resolver, and zod drops fields that are not in
     * that schema. The values passed to handleSubmit therefore contain only
     * the current step. Read the full form state and validate it against the
     * complete schema before submitting, otherwise earlier steps (name,
     * national code, password) are missing from the request.
     */
    const allValues = form.getValues();
    const parsed = signupSchema.safeParse(allValues);

    if (!parsed.success) {
      let firstInvalidStep: SignupStep = 3;

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field !== "string" || !(field in allValues)) continue;

        form.setError(field as keyof SignupValues, { message: issue.message });

        const step = SIGNUP_STEPS.find((item) =>
          (item.fields as readonly string[]).includes(field),
        )?.step;

        if (step && step < firstInvalidStep) {
          firstInvalidStep = step;
        }
      }

      setActiveStep(firstInvalidStep);
      return;
    }

    const result = await registerAction(parsed.data);
    if (!result.ok) {
      if (result.errors) {
        for (const [field, message] of Object.entries(result.errors)) {
          if (field in allValues) {
            form.setError(field as keyof SignupValues, { message });
          }
        }
      }
      setServerError(result.message ?? "ثبتنام با موفقیت انجام نشد.");
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  }

  function handleBack() {
    setActiveStep((prev) => (prev - 1) as SignupStep);
  }

  return (
    <div className="relative mt-8 w-full max-w-md">
      <div
        aria-hidden="true"
        className="text-primary-500 absolute -top-9 left-1/2 z-10 flex size-18 -translate-x-1/2 items-center justify-center rounded-3xl border border-white/70 bg-white/55 shadow-sm backdrop-blur-xl"
      >
        <HugeiconsIcon icon={UserGroupIcon} size={38} strokeWidth={2} />
      </div>

      <GlassCard
        glass="soft"
        className="relative rounded-[2.5rem] px-5 pt-12 pb-5 shadow-xl sm:px-8 sm:pt-18 sm:pb-8"
      >
        <SignupSteps activeStep={activeStep} onStepChange={setActiveStep} />

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleNext)}
            className="mt-7 space-y-3"
            noValidate
          >
            <div
              key={activeStep}
              className="animate-in fade-in-0 slide-in-from-bottom-2 space-y-4 duration-300"
            >
              {/* Header */}
              <div className="text-center">
                <h2 className="text-primary-800 text-xl leading-tight font-bold sm:text-3xl md:text-2xl">
                  {activeStep === 1
                    ? "اطلاعات اولیه را وارد کنید"
                    : activeStep === 2
                      ? "رمز عبور خود را تنظیم کنید"
                      : "اطلاعات تکمیلی را وارد کنید"}
                </h2>
                <p className="text-foreground-strong/75 mt-3 text-xs leading-relaxed font-medium">
                  {activeStep === 1
                    ? "لطفاً کد ملی و نام و نام خانوادگی خود را وارد نمایید."
                    : activeStep === 2
                      ? "برای ادامه، یک رمز عبور معتبر وارد نمایید."
                      : "لطفاً اطلاعات درمانی خود را تکمیل نمایید."}
                </p>
              </div>

              {activeStep === 1 ? (
                <>
                  {/* National code */}
                  <FormField
                    control={form.control}
                    name="nationalCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sr-only">کد ملی</FormLabel>
                        <InputGroup variant="primary">
                          <InputGroupAddon align="inline-start">
                            <HugeiconsIcon
                              icon={CreditCardIcon}
                              className="size-5"
                            />
                          </InputGroupAddon>
                          <FormControl>
                            <InputGroupInput
                              {...field}
                              variant="primary"
                              type="text"
                              inputMode="numeric"
                              autoComplete="username"
                              maxLength={10}
                              placeholder="کد ملی"
                            />
                          </FormControl>
                        </InputGroup>
                        <FormDescription className="text-foreground-strong/65 mt-2 pe-1 text-xs leading-relaxed">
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
                        <FormLabel className="sr-only">
                          نام و نام خانوادگی
                        </FormLabel>
                        <InputGroup variant="primary">
                          <InputGroupAddon align="inline-start">
                            <HugeiconsIcon icon={UserIcon} className="size-5" />
                          </InputGroupAddon>
                          <FormControl>
                            <InputGroupInput
                              {...field}
                              variant="primary"
                              type="text"
                              autoComplete="name"
                              placeholder="نام و نام خانوادگی"
                            />
                          </FormControl>
                        </InputGroup>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              ) : activeStep === 2 ? (
                <SignupPasswordStep control={form.control} />
              ) : (
                <SignupDetailsStep form={form} />
              )}
            </div>

            {activeStep > 1 && (
              <Button
                type="button"
                variant="secondary"
                size="full"
                onClick={handleBack}
              >
                <span className="w-full text-center">مرحله قبل</span>
                {/* <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={30}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className="absolute end-6 top-1/2 -translate-y-1/2"
                /> */}
              </Button>
            )}

            {serverError && (
              <p
                role="alert"
                className="bg-danger/10 text-danger rounded-2xl px-3 py-2 text-center text-xs font-bold"
              >
                {serverError}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="full"
              className="mt-2"
              disabled={form.formState.isSubmitting}
            >
              <span className="w-full text-center">
                {form.formState.isSubmitting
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
                className="absolute end-6 top-1/2 -translate-y-1/2"
              />
            </Button>
          </form>
        </Form>

        {/* Divider / Login — only on the first step */}
        {activeStep === 1 && (
          <>
            <div className="mt-4 flex items-center gap-3" aria-hidden="true">
              <span className="bg-primary-200/90 h-px flex-1" />
              <span className="text-foreground-strong/55 text-sm">یا</span>
              <span className="bg-primary-200/90 h-px flex-1" />
            </div>

            <Button asChild variant="secondary" size="full" className="mt-4">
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
          </>
        )}
      </GlassCard>
    </div>
  );
}

export default SignupForm;
