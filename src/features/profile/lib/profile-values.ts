import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import {
  cancerTypeOptions,
  genderOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import type { SelectOption } from "@/shared/lib/select-options";
import { labelForValue, resolveOptionValue } from "@/shared/lib/select-options";
import type { SessionUser } from "@/shared/types/session-user";

export type { SessionUser };

export function toProfileValues(user: SessionUser): ProfileValues {
  return {
    fullName: user.name,
    age: user.age === null ? "" : String(user.age),
    gender: resolveOptionValue(
      genderOptions,
      user.gender,
    ) as ProfileValues["gender"],
    cancerType: resolveOptionValue(cancerTypeOptions, user.cancerType),
    treatmentStage: resolveOptionValue(treatmentStageOptions, user.stage),
    phone: user.phone ?? "",
    address: user.address ?? "",
  };
}

export function displayAge(age: number | null): string {
  return age === null ? "سن ثبت نشده" : `${age} سال`;
}

export function labelFor(
  options: readonly SelectOption[],
  value: string | null,
): string {
  return labelForValue(options, value) ?? "ثبت نشده";
}
