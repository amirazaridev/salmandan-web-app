import "server-only";

import type { User } from "@/generated/prisma/client";
import {
  CANCER_TYPE_LABELS,
  GENDER_LABELS,
  TREATMENT_STAGE_LABELS,
} from "@/shared/constants/profile-options";
import type { ApiUser } from "@/shared/types/api-user";

function genderLabel(code: string | null): string | null {
  return code ? (GENDER_LABELS[code] ?? null) : null;
}

function cancerTypeLabel(code: string | null): string | null {
  return code ? (CANCER_TYPE_LABELS[code] ?? null) : null;
}

function treatmentStageLabel(code: string | null): string | null {
  return code ? (TREATMENT_STAGE_LABELS[code] ?? null) : null;
}

export function toApiUser(user: User): ApiUser {
  return {
    id: user.id,
    nationalCode: user.nationalCode,
    name: user.fullName,
    age: user.age,
    gender: genderLabel(user.gender),
    cancerType: cancerTypeLabel(user.cancerType),
    stage: treatmentStageLabel(user.treatmentStage),
    phone: user.phone,
    address: user.address,
  };
}
