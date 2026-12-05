import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import { SIGNUP_STEPS, SignupStep } from "../constants";

type SignupField = keyof SignupValues;
export function getStepFields(step: SignupStep): SignupField[] {
  const current = SIGNUP_STEPS.find((item) => item.step === step);
  return current ? [...current.fields] : [];
}
