import { zodResolver } from "@hookform/resolvers/zod";
import {
  SignupValues,
  stepOneSchema,
  stepThreeSchema,
  stepTwoSchema,
} from "../schemas/signup.schema";
import type { Resolver } from "react-hook-form";

export const STEP_CONTENT: Record<
  SignupStep,
  { title: string; description: string }
> = {
  1: {
    title: "اطلاعات اولیه را وارد کنید",
    description: "لطفاً کد ملی و نام و نام خانوادگی خود را وارد نمایید.",
  },
  2: {
    title: "رمز عبور خود را تنظیم کنید",
    description: "برای ادامه، یک رمز عبور معتبر وارد نمایید.",
  },
  3: {
    title: "اطلاعات تکمیلی را وارد کنید",
    description: "لطفاً اطلاعات درمانی خود را تکمیل نمایید.",
  },
};

export const SIGNUP_STEPS = [
  { step: 1, label: "اطلاعات پایه", fields: ["nationalCode", "fullName"] },
  { step: 2, label: "رمز عبور", fields: ["password", "passwordConfirmation"] },
  {
    step: 3,
    label: "تکمیل اطلاعات",
    fields: ["age", "gender", "cancerType", "treatmentStage"],
  },
] as const;

export type SignupStep = (typeof SIGNUP_STEPS)[number]["step"];

export const stepResolvers: Record<SignupStep, Resolver<SignupValues>> = {
  1: zodResolver(stepOneSchema) as unknown as Resolver<SignupValues>,
  2: zodResolver(stepTwoSchema) as unknown as Resolver<SignupValues>,
  3: zodResolver(stepThreeSchema) as unknown as Resolver<SignupValues>,
};
