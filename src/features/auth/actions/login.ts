"use server";

import {
  loginSchema,
  type LoginValues,
} from "@/features/auth/schemas/login.schema";
import { authenticate, type AuthResult } from "@/features/auth/lib/auth-api";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type { LoginValues };
export type LoginResult = AuthResult;

export async function loginAction(values: LoginValues): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "ورودیهای وارد شده معتبر نیستند.",
      errors: toZodFieldErrors(parsed.error),
    };
  }

  return authenticate({
    path: "/login",
    body: {
      nationalCode: parsed.data.nationalCode,
      password: parsed.data.password,
      remember: parsed.data.remember,
    },
    successMessage: "ورود با موفقیت انجام شد.",
    failureMessage: "ورود انجام نشد.",
  });
}
