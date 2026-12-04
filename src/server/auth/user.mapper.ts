import "server-only";

import type { User } from "@/generated/prisma/client";
import {
  cancerTypeOptions,
  genderOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import { labelForValue } from "@/shared/lib/select-options";
import type { ApiUser } from "@/shared/types/api-user";

export function toApiUser(user: User): ApiUser {
  return {
    id: user.id,
    nationalCode: user.nationalCode,
    name: user.fullName,
    age: user.age,
    gender: labelForValue(genderOptions, user.gender),
    cancerType: labelForValue(cancerTypeOptions, user.cancerType),
    stage: labelForValue(treatmentStageOptions, user.treatmentStage),
    phone: user.phone,
    address: user.address,
  };
}
