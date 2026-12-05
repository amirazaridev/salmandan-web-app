"use server";

import { revalidatePath } from "next/cache";

import { getRequiredUser } from "@/server/auth/session";
import { updateArticleProgress } from "@/features/education/server/article.repository";
import { EDUCATION_MESSAGES } from "@/shared/constants/messages";
import type { ActionResult } from "@/shared/types/action-result";

export type UpdateProgressResult = ActionResult<null>;

export async function updateProgressAction(
  slug: string,
  progress: number,
): Promise<UpdateProgressResult> {
  if (!slug || typeof slug !== "string") {
    return { ok: false, message: EDUCATION_MESSAGES.invalidArticle };
  }

  if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
    return { ok: false, message: EDUCATION_MESSAGES.invalidProgress };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const article = await updateArticleProgress(auth.user.id, slug, progress);
  if (!article) {
    return { ok: false, message: EDUCATION_MESSAGES.notFound };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/education");
  revalidatePath(`/dashboard/education/${slug}`);

  return { ok: true, data: null, message: EDUCATION_MESSAGES.progressSaved };
}
