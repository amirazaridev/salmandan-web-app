import { z } from "zod";

import {
  cancerTypeOptions,
  genderOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";

function optionalCode(options: { value: string }[], message: string) {
  const values = new Set(options.map((option) => option.value));
  return z
    .string()
    .refine((value) => value === "" || values.has(value), message);
}

export const profileSchema = z.object({
  fullName: z.string().trim().min(1, "نام و نام خانوادگی را وارد کنید."),
  age: z.string().refine(
    (value) =>
      value === "" ||
      (/^\d{1,3}$/.test(value) &&
        Number(value) >= 1 &&
        Number(value) <= 120),
    "سن معتبری وارد کنید.",
  ),
  gender: optionalCode(genderOptions, "جنسیت معتبر نیست."),
  cancerType: optionalCode(cancerTypeOptions, "نوع سرطان معتبر نیست."),
  treatmentStage: optionalCode(
    treatmentStageOptions,
    "مرحله درمان معتبر نیست.",
  ),
  phone: z.string().trim().max(20, "شماره تماس خیلی طولانی است.").default(""),
  address: z.string().trim().max(500, "نشانی خیلی طولانی است.").default(""),
});

export type ProfileValues = z.infer<typeof profileSchema>;
