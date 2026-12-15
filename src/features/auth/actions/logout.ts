"use server";

import { revalidatePaths } from "@/shared/lib/revalidate";

import { endSession } from "@/server/auth/session";
import { ROUTES } from "@/shared/constants/routes";

export async function logoutAction() {
  await endSession();
  revalidatePaths(ROUTES.root);

  return { ok: true };
}
