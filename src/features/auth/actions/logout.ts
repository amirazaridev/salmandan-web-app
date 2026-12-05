"use server";

import { revalidatePath } from "next/cache";

import { endSession } from "@/server/auth/session";

export async function logoutAction() {
  await endSession();
  revalidatePath("/");

  return { ok: true };
}
