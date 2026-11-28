"use server";

import { ApiError, apiFetch } from "@/server/http/api-server";

export type ToggleMedicationResult = {
  ok: boolean;
  message?: string;
};

export async function toggleMedicationAction(
  medicationId: string,
  done: boolean,
): Promise<ToggleMedicationResult> {
  if (!medicationId?.trim()) {
    return { ok: false, message: "شناسه یادآوری معتبر نیست." };
  }

  try {
    await apiFetch(`/medications/${encodeURIComponent(medicationId)}/taken`, {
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
