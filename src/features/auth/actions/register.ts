"use server";

import { cookies } from "next/headers";

import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import { apiBaseUrl, TOKEN_COOKIE } from "@/shared/lib/api-server";

export type RegisterResult = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function registerAction(
  values: SignupValues,
): Promise<RegisterResult> {
  if (values.password !== values.passwordConfirmation) {
    return {
      ok: false,
      errors: { passwordConfirmation: "تأیید رمز عبور مطابقت ندارد." },
    };
  }

  let payload: {
    message?: string;
    data?: { token?: string; token_type?: string; user?: unknown };
    errors?: Record<string, string[]>;
  };

  try {
    const response = await fetch(`${apiBaseUrl()}/register`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: values.fullName,
        nationalCode: values.nationalCode,
        password: values.password,
        password_confirmation: values.passwordConfirmation,
        age: Number(values.age),
        gender: values.gender,
        cancerType: values.cancerType,
        treatmentStage: values.treatmentStage,
        remember: true,
      }),
      cache: "no-store",
    });
    payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errors: Record<string, string> = {};
      for (const [field, messages] of Object.entries(payload.errors ?? {})) {
        const key = field === "password_confirmation" ? "passwordConfirmation" : field;
        errors[key] = messages?.[0] ?? "مقدار این فیلد معتبر نیست.";
      }
      return {
        ok: false,
        message: payload.message ?? "ثبتنام با موفقیت انجام نشد.",
        errors,
      };
    }
  } catch {
    return { ok: false, message: "سرور API در دسترس نیست." };
  }

  const token = payload.data?.token;
  if (!token) {
    return { ok: false, message: "توکنی از سرور API دریافت نشد." };
  }

  const store = await cookies();
  store.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return { ok: true, message: payload.message ?? "ثبتنام با موفقیت انجام شد." };
}
