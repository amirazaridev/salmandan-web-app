"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { apiBaseUrl, getToken, TOKEN_COOKIE } from "@/shared/lib/api-server";

export async function logoutAction() {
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
      void 0;
    }
  }

  const store = await cookies();
  store.set(TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  revalidatePath("/");

  return { ok: true };
}
