"use server";

import type { AuthResult } from "@/features/auth/lib/auth-result";
import {
  signupSchema,
  type SignupValues,
} from "@/features/auth/schemas/signup.schema";
import { signSessionToken } from "@/server/auth/jwt";
import { hashPassword } from "@/server/auth/password";
import { checkRateLimit, clientIp } from "@/server/auth/rate-limit";
import { setTokenCookie } from "@/server/auth/session-cookie";
import { logError, logWarn } from "@/server/lib/logger";
import {
  createUser,
  isNationalCodeTaken,
} from "@/server/repositories/user.repository";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type RegisterResult = AuthResult;

const DUPLICATE_NATIONAL_CODE = "این کد ملی قبلاً ثبت شده است.";
const TOO_MANY_ATTEMPTS =
  "تعداد تلاش‌های ثبت‌نام بیش از حد مجاز است؛ لطفاً بعداً دوباره تلاش کنید.";

const REGISTER_LIMIT = 5;
const REGISTER_WINDOW_MS = 60 * 60 * 1000;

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

  const ip = await clientIp();
  const rate = checkRateLimit(
    `register:${ip}`,
    REGISTER_LIMIT,
    REGISTER_WINDOW_MS,
  );

  if (!rate.allowed) {
    logWarn("auth.register", "rate limit exceeded", {
      ip,
      retryAfterSeconds: rate.retryAfterSeconds,
    });
    return { ok: false, message: TOO_MANY_ATTEMPTS };
  }

  const data = parsed.data;

  if (data.password !== data.passwordConfirmation) {
    return {
      ok: false,
      message: "تأیید رمز عبور مطابقت ندارد.",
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
    if (isUniqueConstraintError(error)) {
      return {
        ok: false,
        message: DUPLICATE_NATIONAL_CODE,
        errors: { nationalCode: DUPLICATE_NATIONAL_CODE },
      };
    }
    logError("auth.register", error);
    throw error;
  }

  const token = await signSessionToken(user.id);
  await setTokenCookie(token);

  return { ok: true, data: null, message: "ثبت‌نام با موفقیت انجام شد." };
}
