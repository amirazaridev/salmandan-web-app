"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  profileSchema,
  type ProfileValues,
} from "@/features/profile/schemas/profile.schema";
import { getCurrentUser } from "@/server/auth/session";
import { clearTokenCookie } from "@/server/http/api-server";
import { updateUserProfile } from "@/server/repositories/user.repository";
import { toZodFieldErrors } from "@/shared/lib/form-errors";

export type UpdateProfileResult = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<keyof ProfileValues, string>>;
};

export async function updateProfileAction(
  values: ProfileValues,
): Promise<UpdateProfileResult> {
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "اطلاعات وارد شده معتبر نیستند.",
      errors: toZodFieldErrors(parsed.error),
    };
  }

  const currentUser = await getCurrentUser();
  if (!currentUser) {
    await clearTokenCookie();
    redirect("/login");
  }

  const data = parsed.data;

  try {
    await updateUserProfile(currentUser.id, {
      fullName: data.fullName,
      age: data.age === "" ? null : Number(data.age),
      gender: data.gender || null,
      cancerType: data.cancerType || null,
      treatmentStage: data.treatmentStage || null,
      phone: data.phone || null,
      address: data.address || null,
    });
  } catch {
    return { ok: false, message: "ذخیره پروفایل با خطا مواجه شد." };
  }

  revalidatePath("/dashboard/profile");
  return { ok: true, message: "پروفایل با موفقیت بهروز شد." };
}
