"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { LogInIcon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { registerAction } from "@/features/auth/actions/register";
import SignupDetailsStep from "@/features/auth/components/signup/signup-details-step";
import SignupPasswordStep from "@/features/auth/components/signup/signup-password-step";
import SignupSteps from "@/features/auth/components/signup/signup-steps";

import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { Form } from "@/shared/components/ui/form";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { useRouter } from "next/navigation";
import SignupBasicInfoStep from "./signup-basic-info-step";
import {
  SIGNUP_STEPS,
  STEP_CONTENT,
  stepResolvers,
  type SignupStep,
} from "../../constants";
import SignupFooterButtons from "./signup-footer-buttons";
import AuthSwitch from "../shared/auth-switch";
import AuthHeader from "../shared/auth-header";
import { ROUTES } from "@/shared/constants/routes";

function SignupForm() {
  const [activeStep, setActiveStep] = useState<SignupStep>(1);
  const router = useRouter();

  const form = useForm<SignupValues>({
    resolver: stepResolvers[activeStep],
    defaultValues: {
      nationalCode: "",
      fullName: "",
      password: "",
      passwordConfirmation: "",
      age: "",
      gender: "" as SignupValues["gender"],
      cancerType: "",
      treatmentStage: "",
    },
  });

  async function handleNext() {
    if (activeStep === 1) {
      setActiveStep(2);
      return;
    }
    if (activeStep === 2) {
      setActiveStep(3);
      return;
    }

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
      toast.error(result.message ?? "ثبتنام با موفقیت انجام نشد.");
      return;
    }

    router.replace(ROUTES.home);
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
              <AuthHeader
                title={STEP_CONTENT[activeStep].title}
                description={STEP_CONTENT[activeStep].description}
              />

              {activeStep === 1 ? (
                <SignupBasicInfoStep control={form.control} />
              ) : activeStep === 2 ? (
                <SignupPasswordStep control={form.control} />
              ) : (
                <SignupDetailsStep
                  control={form.control}
                  clearErrors={form.clearErrors}
                  setValue={form.setValue}
                />
              )}
            </div>
            <SignupFooterButtons
              activeStep={activeStep}
              handleBack={handleBack}
              isSubmitting={form.formState.isSubmitting}
            />
          </form>
        </Form>

        {/* Divider / Login */}
        {activeStep === 1 && (
          <AuthSwitch
            path={ROUTES.login}
            icon={LogInIcon}
            text="ورود به حساب کاربری"
          />
        )}
      </GlassCard>
    </div>
  );
}

export default SignupForm;
