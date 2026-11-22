export type ApiUser = {
  id: number;
  fullName: string;
  nationalCode: string;
  age: number | null;
  gender: string | null;
  cancerType: string | null;
  treatmentStage: string | null;
};

export type ProfileValues = Record<string, string>;

export function toProfileValues(user: ApiUser): ProfileValues {
  return {
    fullName: user.fullName,
    age: user.age === null ? "" : String(user.age),
    gender: user.gender ?? "",
    cancerType: user.cancerType ?? "",
    treatmentStage: user.treatmentStage ?? "",
    nationalCode: user.nationalCode,
  };
}

export function displayAge(age: number | null): string {
  return age === null ? "سن ثبت نشده" : `${age} سال`;
}

export function labelFor(
  options: { value: string; label: string }[],
  value: string | null,
): string {
  return options.find((option) => option.value === value)?.label ?? "ثبت نشده";
}
