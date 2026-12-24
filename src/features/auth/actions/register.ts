"use server";

import type { AuthResult } from "@/features/auth/domain/auth-result";
import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { Prisma } from "@/generated/prisma/client";
import { hashPassword } from "@/server/auth/password";
import { startSession } from "@/server/auth/session";
import { logError, maskNationalCode } from "@/server/logger";
import {
  createUser,
  isNationalCodeTaken,
} from "@/server/repositories/user.repository";
import { AUTH_MESSAGES, COMMON_MESSAGES } from "@/shared/constants/messages";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type RegisterResult = AuthResult;

function duplicateNationalCodeResult(): RegisterResult {
  return {
    ok: false,
    message: AUTH_MESSAGES.duplicateNationalCode,
    errors: { nationalCode: AUTH_MESSAGES.duplicateNationalCode },
  };
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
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

  try {
    if (await isNationalCodeTaken(data.nationalCode)) {
      return duplicateNationalCodeResult();
    }

    const user = await createUser({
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

    await startSession(user.id);

    return { ok: true, data: null, message: AUTH_MESSAGES.registerSuccess };
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return duplicateNationalCodeResult();
    }

    logError("auth.register", error, {
      nationalCode: maskNationalCode(data.nationalCode),
    });
    return { ok: false, message: COMMON_MESSAGES.unexpectedError };
  }
}
