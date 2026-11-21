import { dashboardUser } from "@/features/overview/data/home-data";

export type ProfileOption = {
  value: string;
  label: string;
};

export type ProfileField = {
  key: string;
  label: string;
  type: "text" | "select";
  options?: ProfileOption[];
};

/**
 * Mock profile values. The name and avatar initial are shared with the home
 * header so the two screens stay consistent until a real API is connected.
 */
export const profileUser = {
  name: dashboardUser.name,
  fallback: dashboardUser.fallback,
  age: "72",
  genderLabel: "مرد",
} as const;

export const genderOptions: ProfileOption[] = [
  { value: "مرد", label: "مرد" },
  { value: "زن", label: "زن" },
];

export const personalInfoFields: ProfileField[] = [
  { key: "name", label: "نام و نام خانوادگی", type: "text" },
  { key: "age", label: "سن", type: "text" },
  { key: "gender", label: "جنسیت", type: "select", options: genderOptions },
  { key: "phone", label: "شماره تماس", type: "text" },
  { key: "address", label: "آدرس", type: "text" },
];

export const medicalInfoFields: ProfileField[] = [
  { key: "cancerType", label: "نوع سرطان", type: "text" },
  { key: "stage", label: "مرحله درمان", type: "text" },
];

/** Editable values keyed by `ProfileField.key`. */
export const initialProfileValues: Record<string, string> = {
  name: profileUser.name,
  age: `${profileUser.age} سال`,
  gender: profileUser.genderLabel,
  phone: "09123223333",
  address: "تهران، خیابان آزادی، پلاک ۱۲",
  cancerType: "سرطان پروستات (ویژه مردان)",
  stage: "در حال دریافت درمان",
};

export const profileNotice =
  "اطلاعات شما به صورت امن ذخیره شده و فقط برای مراقبتهای سلامت استفاده میشود.";
