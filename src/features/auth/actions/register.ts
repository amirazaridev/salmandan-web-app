"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { hashPassword } from "@/server/auth/password";
import { startSession } from "@/server/auth/session";
import { logError } from "@/server/lib/logger";
import {
  createUser,
  isNationalCodeTaken,
} from "@/server/repositories/user.repository";
import { AUTH_MESSAGES, COMMON_MESSAGES } from "@/shared/constants/messages";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type RegisterResult = AuthResult;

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
      message: COMMON_MESSAGES.invalidData,
      errors: toZodFieldErrors(parsed.error),
    };
  }

  const data = parsed.data;

  if (data.password !== data.passwordConfirmation) {
    return {
      ok: false,
      message: AUTH_MESSAGES.passwordMismatch,
      errors: { passwordConfirmation: AUTH_MESSAGES.passwordMismatch },
    };
  }

  if (await isNationalCodeTaken(data.nationalCode)) {
    return {
      ok: false,
      message: AUTH_MESSAGES.duplicateNationalCode,
      errors: { nationalCode: AUTH_MESSAGES.duplicateNationalCode },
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
    if (isUniqueConstraintError(error)) {
      return {
        ok: false,
        message: AUTH_MESSAGES.duplicateNationalCode,
        errors: { nationalCode: AUTH_MESSAGES.duplicateNationalCode },
      };
    }
    logError("auth.register", error);
    throw error;
  }

  await startSession(user.id);

  return { ok: true, data: null, message: AUTH_MESSAGES.registerSuccess };
}
