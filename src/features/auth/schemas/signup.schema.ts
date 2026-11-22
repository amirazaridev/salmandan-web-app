import { z } from "zod";

export const stepOneSchema = z.object({
  nationalCode: z
    .string()
    .min(1, "کد ملی را وارد کنید.")
    .regex(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد."),
  fullName: z.string().min(1, "نام و نام خانوادگی را وارد کنید."),
});

export const stepTwoSchema = z.object({
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
  passwordConfirmation: z.string().min(1, "تکرار رمز عبور را وارد کنید."),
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
  .merge(stepTwoSchema)
  .merge(stepThreeSchema);

export type SignupValues = z.infer<typeof signupSchema>;
