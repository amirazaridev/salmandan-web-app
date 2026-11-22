"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { ApiUser } from "@/features/profile/lib/api";
import {
  ApiError,
  apiFetch,
  clearTokenCookie,
} from "@/shared/lib/api-server";

export type UpdateProfileResult = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function updateProfileAction(
  values: Record<string, string>,
): Promise<UpdateProfileResult> {
  const payload = {
    fullName: values.fullName,
    age: values.age === "" ? null : Number(values.age),
    gender: values.gender || null,
    cancerType: values.cancerType || null,
    treatmentStage: values.treatmentStage || null,
    phone: values.phone?.trim() || null,
    address: values.address?.trim() || null,
  };

  try {
    const result = await apiFetch<ApiUser>("/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    revalidatePath("/dashboard/profile");
    return { ok: true, message: result.message };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        await clearTokenCookie();
        redirect("/login");
      }
      const errors: Record<string, string> = {};
      for (const [field, messages] of Object.entries(error.errors ?? {})) {
        errors[field] = messages?.[0] ?? "مقدار این فیلد معتبر نیست.";
      }
      return {
        ok: false,
        message: error.message,
        errors,
      };
    }

    return { ok: false, message: "ذخیره پروفایل با خطا مواجه شد." };
  }
}
