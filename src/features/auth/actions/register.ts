"use server";

import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { authenticate, type AuthResult } from "@/features/auth/lib/auth-api";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type RegisterResult = AuthResult;

export async function registerAction(
  values: SignupValues,
): Promise<RegisterResult> {
  const parsed = signupSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "اطلاعات وارد شده معتبر نیستند.",
      errors: toZodFieldErrors(parsed.error),
    };
  }

  if (parsed.data.password !== parsed.data.passwordConfirmation) {
    return {
      ok: false,
      errors: { passwordConfirmation: "تأیید رمز عبور مطابقت ندارد." },
    };
  }

  return authenticate({
    path: "/register",
    body: {
      fullName: parsed.data.fullName,
      nationalCode: parsed.data.nationalCode,
      password: parsed.data.password,
      password_confirmation: parsed.data.passwordConfirmation,
      age: Number(parsed.data.age),
      gender: parsed.data.gender,
      cancerType: parsed.data.cancerType,
      treatmentStage: parsed.data.treatmentStage,
      remember: true,
    },
    fieldMap: { password_confirmation: "passwordConfirmation" },
    successMessage: "ثبتنام با موفقیت انجام شد.",
    failureMessage: "ثبتنام انجام نشد.",
  });
}
