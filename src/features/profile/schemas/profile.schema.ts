import { z } from "zod";

import {
  cancerTypeOptions,
  genderValues,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import { isOptionValue } from "@/shared/lib/select-options";

function optionalCode(options: readonly { value: string }[], message: string) {
  return z
    .string()
    .optional()
    .refine((value) => value === "" || isOptionValue(options, value), message);
}

export const profileSchema = z.object({
  fullName: z.string().trim().min(1, "نام و نام خانوادگی را وارد کنید."),
  age: z
    .string()
    .refine(
      (value) =>
        value === "" ||
        (/^\d{1,3}$/.test(value) && Number(value) >= 1 && Number(value) <= 120),
      "سن معتبری وارد کنید.",
    ),
  gender: z.union([z.enum(genderValues), z.literal("")]).optional(),
  cancerType: optionalCode(cancerTypeOptions, "نوع سرطان معتبر نیست."),
  treatmentStage: optionalCode(
    treatmentStageOptions,
    "مرحله درمان معتبر نیست.",
  ),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^09\d{9}$/.test(v), "شماره تماس معتبر نیست.")
    .max(20, "شماره تماس خیلی طولانی است."),
  address: z.string().trim().max(500, "نشانی خیلی طولانی است."),
});

export type ProfileValues = z.infer<typeof profileSchema>;
