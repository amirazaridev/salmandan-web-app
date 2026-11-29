"use server";

import { redirect } from "next/navigation";

import type { Answers } from "@/features/symptoms/data/questions";
import {
  ApiError,
  apiFetch,
  clearTokenCookie,
} from "@/server/http/api-server";

export type SymptomRecordDTO = {
  id: number;
  date: string;
  answers: Record<string, string>;
  pain: number | null;
  fatigue: number | null;
  nausea: number | null;
  safetyFlag: boolean;
};

export type SaveSymptomsResult = {
  ok: boolean;
  message?: string;
  record?: SymptomRecordDTO;
};

export async function saveSymptomsAction(
  answers: Answers,
): Promise<SaveSymptomsResult> {
  const clean: Record<string, string> = {};

  for (const [key, value] of Object.entries(answers)) {
    if (typeof value === "string" && value.trim() !== "") {
      clean[key] = value;
    }
  }

  try {
    const result = await apiFetch<SymptomRecordDTO>("/symptoms", {
      method: "POST",
      body: JSON.stringify({ answers: clean }),
    });

    return { ok: true, message: result.message, record: result.data };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        await clearTokenCookie();
        redirect("/login");
      }
      return { ok: false, message: error.message };
    }

    return { ok: false, message: "ثبت علائم با خطا مواجه شد." };
  }
}
