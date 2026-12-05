"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/server/auth/session";
import { updateArticleProgress } from "@/server/repositories/article.repository";
import type { ActionResult } from "@/shared/types/action-result";

export type UpdateProgressResult = ActionResult<null>;

export async function updateProgressAction(
  slug: string,
  progress: number,
): Promise<UpdateProgressResult> {
  if (!slug || typeof slug !== "string") {
    return { ok: false, message: "مقاله معتبر نیست." };
  }

  if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
    return {
      ok: false,
      message: "پیشرفت باید عدد صحیحی بین ۰ تا ۱۰۰ باشد.",
    };
  }

  const user = await getCurrentUser();
  if (!user) {
    return {
      ok: false,
      message: "نشست شما منقضی شد. لطفاً دوباره وارد شوید.",
      unauthorized: true,
    };
  }

  const article = await updateArticleProgress(user.id, slug, progress);
  if (!article) {
    return { ok: false, message: "مقاله موردنظر پیدا نشد." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/education");
  revalidatePath(`/dashboard/education/${slug}`);

  return { ok: true, data: null, message: "پیشرفت مطالعه به‌روز شد." };
}
