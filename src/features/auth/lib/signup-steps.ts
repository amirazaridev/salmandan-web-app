import type { SignupValues } from "@/features/auth/schemas/signup.schema";

export const SIGNUP_STEPS = [
  { step: 1, label: "اطلاعات پایه", fields: ["nationalCode", "fullName"] },
  { step: 2, label: "رمز عبور", fields: ["password", "passwordConfirmation"] },
  {
    step: 3,
    label: "تکمیل اطلاعات",
    fields: ["age", "gender", "cancerType", "treatmentStage"],
  },
] as const;

export type SignupStep = (typeof SIGNUP_STEPS)[number]["step"];
type SignupField = keyof SignupValues;

export function getStepFields(step: SignupStep): SignupField[] {
  const current = SIGNUP_STEPS.find((item) => item.step === step);
  return current ? [...current.fields] : [];
}
