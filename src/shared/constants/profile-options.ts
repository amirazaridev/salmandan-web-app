import type { SelectOption } from "@/shared/lib/select-options";

export type { SelectOption };

export const genderValues = ["female", "male"] as const;

export type Gender = (typeof genderValues)[number];

export const genderOptions: readonly (SelectOption & { value: Gender })[] = [
  { value: "female", label: "زن" },
  { value: "male", label: "مرد" },
];

type CancerTypeOption = SelectOption & { genders: readonly Gender[] };

const cancerTypes: readonly CancerTypeOption[] = [
  { value: "breast", label: "سرطان پستان", genders: ["female"] },
  { value: "prostate", label: "سرطان پروستات", genders: ["male"] },
  {
    value: "urinary",
    label: "سرطان مثانه / دستگاه ادراری-تناسلی",
    genders: ["female", "male"],
  },
];

export const cancerTypeOptions: readonly SelectOption[] = cancerTypes;

export function cancerOptionsForGender(
  gender?: string | null,
): readonly SelectOption[] {
  if (gender !== "female" && gender !== "male") return cancerTypes;
  return cancerTypes.filter((option) => option.genders.includes(gender));
}

export const treatmentStageOptions: readonly SelectOption[] = [
  { value: "active", label: "در حال دریافت درمان فعال" },
  { value: "post", label: "دوره مراقبت‌های پس از درمان" },
];
