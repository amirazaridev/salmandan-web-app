"use server";

import { getRequiredUser } from "@/server/auth/session";
import { logError } from "@/server/logger";
import { updateArticleProgress } from "@/features/education/server/article.repository";
import { EDUCATION_MESSAGES } from "@/shared/constants/messages";
import { articleHref, ROUTES } from "@/shared/constants/routes";
import { revalidatePaths } from "@/shared/lib/revalidate";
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

  try {
    const article = await updateArticleProgress(auth.user.id, slug, progress);
    if (!article) {
      return { ok: false, message: EDUCATION_MESSAGES.notFound };
    }

    revalidatePaths(ROUTES.home, ROUTES.education, articleHref(slug));

    return { ok: true, data: null, message: EDUCATION_MESSAGES.progressSaved };
  } catch (error) {
    logError("education.progress", error, { userId: auth.user.id, slug });
    return { ok: false, message: EDUCATION_MESSAGES.saveFailed };
  }
}
