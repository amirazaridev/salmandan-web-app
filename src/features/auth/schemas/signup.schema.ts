import { z } from "zod";

import { nationalCodeSchema } from "@/features/auth/schemas/national-code";

export const stepOneSchema = z.object({
  nationalCode: nationalCodeSchema,
  fullName: z.string().min(1, "نام و نام خانوادگی را وارد کنید."),
});

export const stepTwoSchema = z
  .object({
    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
    passwordConfirmation: z.string().min(1, "تکرار رمز عبور را وارد کنید."),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "رمز عبور و تکرار آن یکسان نیستند.",
    path: ["passwordConfirmation"],
  });

export const stepThreeSchema = z.object({
  age: z
    .string()
    .min(1, "سن را وارد کنید.")
    .regex(/^\d{1,3}$/, "سن معتبری وارد کنید.")
    .refine(
      (value) => Number(value) >= 1 && Number(value) <= 120,
      "سن باید بین ۱ تا ۱۲۰ باشد.",
    ),
  gender: z.string().min(1, "جنسیت را انتخاب کنید."),
  cancerType: z.string().min(1, "نوع سرطان را انتخاب کنید."),
  treatmentStage: z.string().min(1, "مرحله درمان را انتخاب کنید."),
});

export const signupSchema = stepOneSchema
  .safeExtend(stepTwoSchema._zod.def.shape)
  .safeExtend(stepThreeSchema.shape);

export type SignupValues = z.infer<typeof signupSchema>;
