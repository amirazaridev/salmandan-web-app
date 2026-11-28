"use server";

import { revalidatePath } from "next/cache";

import { clearTokenCookie } from "@/shared/lib/api-server";

export async function logoutAction() {
  await clearTokenCookie();
  revalidatePath("/");

  return { ok: true };
}
