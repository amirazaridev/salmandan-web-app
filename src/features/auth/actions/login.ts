"use server";

import type { AuthResult } from "@/features/auth/domain/auth-result";
import {
  loginSchema,
  type LoginValues,
} from "@/features/auth/schemas/login.schema";
import { verifyPassword } from "@/server/auth/password";
import { startSession } from "@/server/auth/session";
import { logError, maskNationalCode } from "@/server/logger";
import { findUserByNationalCode } from "@/server/repositories/user.repository";
import { AUTH_MESSAGES, COMMON_MESSAGES } from "@/shared/constants/messages";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type { LoginValues };
export type LoginResult = AuthResult;

export async function loginAction(values: LoginValues): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: COMMON_MESSAGES.invalidInput,
      errors: toZodFieldErrors(parsed.error),
    };
  }

  try {
    const user = await findUserByNationalCode(parsed.data.nationalCode);

    if (!user || !(await verifyPassword(parsed.data.password, user.password))) {
      return {
        ok: false,
        message: AUTH_MESSAGES.invalidCredentials,
        errors: { nationalCode: AUTH_MESSAGES.invalidCredentials },
      };
    }

    await startSession(user.id);
  } catch (error) {
    logError("auth.login", error, {
      nationalCode: maskNationalCode(parsed.data.nationalCode),
    });
    return { ok: false, message: AUTH_MESSAGES.loginUnavailable };
  }

  return { ok: true, data: null, message: AUTH_MESSAGES.loginSuccess };
}
