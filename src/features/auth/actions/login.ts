"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  loginSchema,
  type LoginValues,
} from "@/features/auth/schemas/login.schema";
import { signSessionToken, tokenLifetimeSeconds } from "@/server/auth/jwt";
import { verifyPassword } from "@/server/auth/password";
import { setTokenCookie } from "@/server/http/api-server";
import { findUserByNationalCode } from "@/server/repositories/user.repository";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type { LoginValues };
export type LoginResult = AuthResult;

const INVALID_CREDENTIALS = "کد ملی یا رمز عبور نادرست است.";

export async function loginAction(values: LoginValues): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "ورودی‌های وارد شده معتبر نیستند.",
      errors: toZodFieldErrors(parsed.error),
    };
  }

  const user = await findUserByNationalCode(parsed.data.nationalCode);
  if (!user || !(await verifyPassword(parsed.data.password, user.password))) {
    return {
      ok: false,
      message: INVALID_CREDENTIALS,
      errors: { nationalCode: INVALID_CREDENTIALS },
    };
  }

  const token = await signSessionToken(user.id);
  await setTokenCookie(token);

  return { ok: true, message: "ورود با موفقیت انجام شد." };
}
