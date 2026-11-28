"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { signSessionToken } from "@/server/auth/jwt";
import { hashPassword } from "@/server/auth/password";
import { setTokenCookie } from "@/server/http/api-server";
import {
  createUser,
  isNationalCodeTaken,
} from "@/server/repositories/user.repository";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type RegisterResult = AuthResult;

const DUPLICATE_NATIONAL_CODE = "این کد ملی قبلاً ثبت شده است.";

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: unknown }).code === "P2002"
  );
}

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

  const data = parsed.data;

  if (data.password !== data.passwordConfirmation) {
    return {
      ok: false,
      errors: { passwordConfirmation: "تأیید رمز عبور مطابقت ندارد." },
    };
  }

  

  if (await isNationalCodeTaken(data.nationalCode)) {
    return {
      ok: false,
      message: DUPLICATE_NATIONAL_CODE,
      errors: { nationalCode: DUPLICATE_NATIONAL_CODE },
    };
  }

  let user;
  try {
    user = await createUser({
      fullName: data.fullName,
      nationalCode: data.nationalCode,
      password: await hashPassword(data.password),
      age: Number(data.age),
      gender: data.gender,
      cancerType: data.cancerType,
      treatmentStage: data.treatmentStage,
      phone: null,
      address: null,
    });
  } catch (error) {
    // The pre-check can still race with a concurrent registration.
    if (isUniqueConstraintError(error)) {
      return {
        ok: false,
        message: DUPLICATE_NATIONAL_CODE,
        errors: { nationalCode: DUPLICATE_NATIONAL_CODE },
      };
    }
    throw error;
  }

  const token = await signSessionToken(user.id);
  await setTokenCookie(token);

  return { ok: true, message: "ثبت‌نام با موفقیت انجام شد." };
}
