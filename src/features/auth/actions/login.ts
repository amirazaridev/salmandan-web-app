"use server";

import { apiBaseUrl, setTokenCookie } from "@/shared/lib/api-server";

export type LoginValues = {
  nationalCode: string;
  password: string;
  remember: boolean;
};

export type LoginResult = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function loginAction(values: LoginValues): Promise<LoginResult> {
  const nationalCode = values.nationalCode?.trim() ?? "";
  const password = values.password ?? "";

  if (!nationalCode || !password) {
    return { ok: false, message: "کد ملی و رمز عبور الزامی است." };
  }

  let payload: {
    message?: string;
    data?: { token?: string; token_type?: string; user?: unknown };
    errors?: Record<string, string[]>;
  };

  try {
    const response = await fetch(`${apiBaseUrl()}/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nationalCode,
        password,
        remember: values.remember,
      }),
      cache: "no-store",
    });
    payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errors: Record<string, string> = {};
      for (const [field, messages] of Object.entries(payload.errors ?? {})) {
        errors[field] = messages?.[0] ?? "مقدار این فیلد معتبر نیست.";
      }
      return {
        ok: false,
        message: payload.message ?? "ورود با موفقیت انجام نشد.",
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

  await setTokenCookie(token);

  return { ok: true, message: payload.message ?? "ورود با موفقیت انجام شد." };
}
