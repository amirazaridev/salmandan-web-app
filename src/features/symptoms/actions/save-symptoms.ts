"use server";

import { revalidatePath } from "next/cache";

import {
  isAllowedAnswer,
  isKnownQuestionId,
  type Answers,
} from "@/features/symptoms/domain/catalog";
import {
  hasSafetyFlag,
  symptomScores,
} from "@/features/symptoms/domain/scoring";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { getRequiredUser } from "@/server/auth/session";
import { logError } from "@/server/logger";
import { upsertSymptom } from "@/features/symptoms/server/symptom.repository";
import { SYMPTOM_MESSAGES } from "@/shared/constants/messages";
import { dayKeyInTehran } from "@/shared/lib/date";
import type { ActionResult } from "@/shared/types/action-result";

export type SaveSymptomsResult = ActionResult<SymptomRecordDTO>;

export async function saveSymptomsAction(
  answers: Answers,
): Promise<SaveSymptomsResult> {
  const auth = await getRequiredUser();
  if (!auth.ok) return auth.error;

  const clean: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const [id, value] of Object.entries(answers)) {
    if (value == null || value.trim() === "") continue;
    if (!isKnownQuestionId(id)) continue;

    if (!isAllowedAnswer(id, value)) {
      errors[id] = SYMPTOM_MESSAGES.invalidAnswer;
      continue;
    }

    clean[id] = value;
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: SYMPTOM_MESSAGES.invalidAnswers,
      errors,
    };
  }

  try {
    const record = await upsertSymptom(
      auth.user.id,
      dayKeyInTehran(),
      clean,
      symptomScores(clean),
      hasSafetyFlag(clean),
    );

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/symptoms");

    return {
      ok: true,
      data: record,
      message: SYMPTOM_MESSAGES.saved,
    };
  } catch (error) {
    logError("symptoms.save", error, { userId: auth.user.id });
    return { ok: false, message: SYMPTOM_MESSAGES.saveFailed };
  }
}
