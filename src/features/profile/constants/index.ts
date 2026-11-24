import {
  cancerTypeOptions,
  genderOptions,
  treatmentStageOptions,
  type SelectOption,
} from "@/shared/constants/profile-options";

export type ProfileField = {
  key: string;
  label: string;
  type: "text" | "number" | "select";
  options?: SelectOption[];
  readOnly?: boolean;
};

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
