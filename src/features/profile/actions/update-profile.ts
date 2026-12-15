"use server";

import {
  profileSchema,
  type ProfileValues,
} from "@/features/profile/schemas/profile.schema";
import { getRequiredUser } from "@/server/auth/session";
import { logError } from "@/server/logger";
import { updateUserProfile } from "@/server/repositories/user.repository";
import { COMMON_MESSAGES, PROFILE_MESSAGES } from "@/shared/constants/messages";
import { toZodFieldErrors } from "@/shared/lib/form-errors";
import type { ActionResult } from "@/shared/types/action-result";
import { ROUTES } from "@/shared/constants/routes";
import { revalidatePaths } from "@/shared/lib/revalidate";

export type UpdateProfileResult = ActionResult<null>;

export async function updateProfileAction(
  values: ProfileValues,
): Promise<UpdateProfileResult> {
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: COMMON_MESSAGES.invalidData,
      errors: toZodFieldErrors(parsed.error),
    };
  }

  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const data = parsed.data;

  try {
    await updateUserProfile(auth.user.id, {
      fullName: data.fullName,
      age: data.age === "" ? null : Number(data.age),
      gender: data.gender || null,
      cancerType: data.cancerType || null,
      treatmentStage: data.treatmentStage || null,
      phone: data.phone || null,
      address: data.address || null,
    });
  } catch (error) {
    logError("profile.update", error, { userId: auth.user.id });
    return { ok: false, message: PROFILE_MESSAGES.saveFailed };
  }

  revalidatePaths(ROUTES.profile);
  return { ok: true, data: null, message: PROFILE_MESSAGES.saved };
}
