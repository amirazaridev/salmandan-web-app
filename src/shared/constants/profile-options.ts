/** Demographic and treatment options shared by the signup flow and the profile page. */
export type SelectOption = {
  value: string;
  label: string;
};

export const genderOptions: SelectOption[] = [
  { value: "female", label: "زن" },
  { value: "male", label: "مرد" },
];

const breastCancerOption: SelectOption = {
  value: "breast",
  label: "سرطان پستان",
};

const prostateCancerOption: SelectOption = {
  value: "prostate",
  label: "سرطان پروستات",
};

export const urinaryCancerOption: SelectOption = {
  value: "urinary",
  label: "سرطان مثانه / دستگاه ادراری-تناسلی",
};

export const cancerTypeOptions: SelectOption[] = [
  breastCancerOption,
  prostateCancerOption,
  urinaryCancerOption,
];

export const cancerTypeOptionsByGender: Record<
  "female" | "male",
  SelectOption[]
> = {
  female: [breastCancerOption, urinaryCancerOption],
  male: [prostateCancerOption, urinaryCancerOption],
};

export const treatmentStageOptions: SelectOption[] = [
  { value: "active", label: "در حال دریافت درمان فعال" },
  { value: "post", label: "دوره مراقبت‌های پس از درمان" },
];

export const GENDER_LABELS: Record<string, string> = {
  female: "زن",
  male: "مرد",
};

export const CANCER_TYPE_LABELS: Record<string, string> = {
  breast: "سرطان پستان (ویژه زنان)",
  prostate: "سرطان پروستات (ویژه مردان)",
  urinary: "سرطان مثانه / دستگاه ادراری-تناسلی (مشترک)",
};

export const TREATMENT_STAGE_LABELS: Record<string, string> = {
  active: "در حال دریافت درمان فعال",
  post: "دوره مراقبت‌های پس از درمان",
};
