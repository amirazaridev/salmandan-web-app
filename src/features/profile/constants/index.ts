export type ProfileOption = {
  value: string;
  label: string;
};

export type ProfileField = {
  key: string;
  label: string;
  type: "text" | "number" | "select";
  options?: ProfileOption[];
  readOnly?: boolean;
};

export const genderOptions: ProfileOption[] = [
  { value: "female", label: "زن" },
  { value: "male", label: "مرد" },
];

export const cancerTypeOptions: ProfileOption[] = [
  { value: "breast", label: "سرطان پستان" },
  { value: "prostate", label: "سرطان پروستات" },
  { value: "urinary", label: "سرطان دستگاه ادراری-تناسلی" },
];

export const treatmentStageOptions: ProfileOption[] = [
  { value: "active", label: "درمان فعال" },
  { value: "post", label: "مراقبت پس از درمان" },
];

export const personalInfoFields: ProfileField[] = [
  { key: "fullName", label: "نام و نام خانوادگی", type: "text" },
  { key: "age", label: "سن", type: "number" },
  { key: "gender", label: "جنسیت", type: "select", options: genderOptions },
  { key: "phone", label: "شماره تماس", type: "text" },
  { key: "address", label: "نشانی", type: "text" },
  {
    key: "nationalCode",
    label: "کد ملی",
    type: "text",
    readOnly: true,
  },
];

export const medicalInfoFields: ProfileField[] = [
  {
    key: "cancerType",
    label: "نوع سرطان",
    type: "select",
    options: cancerTypeOptions,
  },
  {
    key: "treatmentStage",
    label: "مرحله درمان",
    type: "select",
    options: treatmentStageOptions,
  },
];

export const profileNotice =
  "اطلاعات شما به صورت امن ذخیره شده و فقط برای مراقبتهای سلامت استفاده میشود.";
