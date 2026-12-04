"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  loginSchema,
  type LoginValues,
} from "@/features/auth/schemas/login.schema";
import { signSessionToken } from "@/server/auth/jwt";
import { verifyPassword } from "@/server/auth/password";
import {
  checkRateLimit,
  clientIp,
  resetRateLimit,
} from "@/server/auth/rate-limit";
import { setTokenCookie } from "@/server/auth/session-cookie";
import { logError, logWarn, maskNationalCode } from "@/server/lib/logger";
import { findUserByNationalCode } from "@/server/repositories/user.repository";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type { LoginValues };
export type LoginResult = AuthResult;

const INVALID_CREDENTIALS = "کد ملی یا رمز عبور نادرست است.";
const TOO_MANY_ATTEMPTS = "تلاش‌های بیش از حد؛ لطفاً کمی بعد دوباره تلاش کنید.";

const LOGIN_LIMIT = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function loginAction(values: LoginValues): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "ورودی‌های وارد شده معتبر نیستند.",
      errors: toZodFieldErrors(parsed.error),
    };
  }

  const ip = await clientIp();
  const rateKey = `login:${ip}:${parsed.data.nationalCode}`;
  const rate = checkRateLimit(rateKey, LOGIN_LIMIT, LOGIN_WINDOW_MS);

  if (!rate.allowed) {
    logWarn("auth.login", "rate limit exceeded", {
      ip,
      retryAfterSeconds: rate.retryAfterSeconds,
    });
    return { ok: false, message: TOO_MANY_ATTEMPTS };
  }

  let user;
  try {
    user = await findUserByNationalCode(parsed.data.nationalCode);
  } catch (error) {
    logError("auth.login", error, {
      nationalCode: maskNationalCode(parsed.data.nationalCode),
    });
    return {
      ok: false,
      message: "ورود در حال حاضر ممکن نیست؛ لطفاً دوباره تلاش کنید.",
    };
  }

  if (!user || !(await verifyPassword(parsed.data.password, user.password))) {
    return {
      ok: false,
      message: INVALID_CREDENTIALS,
      errors: { nationalCode: INVALID_CREDENTIALS },
    };
  }

  resetRateLimit(rateKey);

  const token = await signSessionToken(user.id);
  await setTokenCookie(token);

  return { ok: true, data: null, message: "ورود با موفقیت انجام شد." };
}
