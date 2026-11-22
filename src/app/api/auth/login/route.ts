import { NextRequest, NextResponse } from "next/server";

import { apiBaseUrl, TOKEN_COOKIE } from "@/shared/lib/api-server";

type LoginBody = {
  nationalCode?: string;
  password?: string;
  remember?: boolean;
};

/** Browser -> Next (BFF) -> Laravel. The token never leaves the server. */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as LoginBody;
  const nationalCode = body.nationalCode?.trim() ?? "";
  const password = body.password ?? "";
  const remember = body.remember === true;

  if (!nationalCode || !password) {
    return NextResponse.json(
      { message: "کد ملی و رمز عبور الزامی است." },
      { status: 422 },
    );
  }

  let payload: {
    message?: string;
    data?: { token?: string; token_type?: string; user?: unknown };
    errors?: Record<string, string[]>;
  };

  try {
    const upstream = await fetch(`${apiBaseUrl()}/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nationalCode, password, remember }),
      cache: "no-store",
    });
    payload = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      return NextResponse.json(
        {
          message: payload.message ?? "ورود با موفقیت انجام نشد.",
          errors: payload.errors,
        },
        { status: upstream.status },
      );
    }
  } catch {
    return NextResponse.json(
      { message: "سرور API در دسترس نیست." },
      { status: 502 },
    );
  }

  const token = payload.data?.token;
  if (!token) {
    return NextResponse.json(
      { message: "توکنی از سرور API دریافت نشد." },
      { status: 502 },
    );
  }

  const response = NextResponse.json({
    message: payload.message ?? "ورود با موفقیت انجام شد.",
    token_type: payload.data?.token_type ?? "Bearer",
    user: payload.data?.user ?? null,
  });

  response.cookies.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: remember ? 60 * 60 * 24 * 30 : 60 * 60 * 24,
  });

  return response;
}
