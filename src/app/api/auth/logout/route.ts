import { NextResponse } from "next/server";

import { apiBaseUrl, getToken, TOKEN_COOKIE } from "@/shared/lib/api-server";

export async function POST() {
  const token = await getToken();

  if (token) {
    try {
      await fetch(`${apiBaseUrl()}/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
    } catch {
      // Even if Laravel is unreachable, the local session must be cleared.
    }
  }

  const response = NextResponse.json({
    message: "خروج از حساب انجام شد.",
  });
  response.cookies.set(TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
