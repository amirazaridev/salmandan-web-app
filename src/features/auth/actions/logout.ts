"use server";

import { revalidatePath } from "next/cache";

import { clearTokenCookie } from "@/server/auth/session-cookie";

export async function logoutAction() {
  await clearTokenCookie();
  revalidatePath("/");

  return { ok: true };
}
