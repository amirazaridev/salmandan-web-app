export type ApiUser = {
  id: number;
  nationalCode: string;
  name: string;
  age: number | null;
  gender: string | null;
  cancerType: string | null;
  stage: string | null;
  phone: string | null;
  address: string | null;
};

export type ProfileValues = Record<string, string>;

/**
 * The API returns Persian display labels for profile enums while the profile
 * form works with the canonical codes. These maps keep the select boxes in
 * sync with the values the user picked.
 */
const genderCodes: Record<string, string> = {
  زن: "female",
  مرد: "male",
};

const cancerTypeCodes: Record<string, string> = {
  "سرطان پستان (ویژه زنان)": "breast",
  "سرطان پروستات (ویژه مردان)": "prostate",
  "سرطان مثانه / دستگاه ادراری-تناسلی (مشترک)": "urinary",
};

const treatmentStageCodes: Record<string, string> = {
  "در حال دریافت درمان فعال": "active",
  "دوره مراقبت‌های پس از درمان": "post",
};

function toCode(
  value: string | null,
  codes: Record<string, string>,
): string {
  if (!value) return "";
  return codes[value] ?? value;
}

export function toProfileValues(user: ApiUser): ProfileValues {
  return {
    fullName: user.name,
    age: user.age === null ? "" : String(user.age),
    gender: toCode(user.gender, genderCodes),
    cancerType: toCode(user.cancerType, cancerTypeCodes),
    treatmentStage: toCode(user.stage, treatmentStageCodes),
    phone: user.phone ?? "",
    address: user.address ?? "",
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
