"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  loginSchema,
  type LoginValues,
} from "@/features/auth/schemas/login.schema";
import { setTokenCookie } from "@/shared/lib/api-server";
import { toZodFieldErrors } from "@/shared/lib/form-errors";
import { signSessionToken, tokenLifetimeSeconds } from "@/shared/lib/jwt";
import { verifyPassword } from "@/shared/lib/password";
import { findUserByNationalCode } from "@/shared/lib/users";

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
  await setTokenCookie(token, tokenLifetimeSeconds());

  return { ok: true, message: "ورود با موفقیت انجام شد." };
}
