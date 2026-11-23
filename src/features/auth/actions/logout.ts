"use server";

import { revalidatePath } from "next/cache";

import {
  apiBaseUrl,
  clearTokenCookie,
  getToken,
} from "@/shared/lib/api-server";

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
    } catch (error) {
      console.error("Logout API failed:", error);
    }
  }

  await clearTokenCookie();
  revalidatePath("/");

  return { ok: true };
}
