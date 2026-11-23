"use server";

import { ApiError, apiFetch } from "@/shared/lib/api-server";

export type ToggleMedicationResult = {
  ok: boolean;
  message?: string;
};

export async function toggleMedicationAction(
  medicationId: number,
  done: boolean,
): Promise<ToggleMedicationResult> {
  if (!Number.isInteger(medicationId) || medicationId < 1) {
    return { ok: false, message: "شناسه یادآوری معتبر نیست." };
  }

  try {
    await apiFetch(`/medications/${medicationId}/taken`, {
      method: done ? "POST" : "DELETE",
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof ApiError) {
      return { ok: false, message: error.message };
    }

    return { ok: false, message: "ذخیره وضعیت یادآوری با خطا مواجه شد." };
  }
}
