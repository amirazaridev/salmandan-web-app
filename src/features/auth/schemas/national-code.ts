import { z } from "zod";

export function isValidIranianNationalCode(value: string): boolean {
  if (!/^\d{10}$/.test(value)) return false;
  if (/^(\d)\1{9}$/.test(value)) return false;

  const digits = value.split("").map(Number);
  const sum = digits
    .slice(0, 9)
    .reduce((total, digit, index) => total + digit * (9 - index), 0);
  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;

  return digits[9] === checkDigit;
}

export const nationalCodeSchema = z
  .string()
  .min(1, "کد ملی را وارد کنید.")
  .regex(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد.")
  .refine(isValidIranianNationalCode, "کد ملی معتبر نیست.");
