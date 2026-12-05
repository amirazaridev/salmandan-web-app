import { z } from "zod";

import { toAsciiDigits } from "@/shared/lib/utils";

export { toAsciiDigits };

export function isValidIranianNationalCode(value: string): boolean {
  const code = toAsciiDigits(value);

  if (!/^\d{10}$/.test(code)) return false;
  if (/^(\d)\1{9}$/.test(code)) return false;

  const digits = code.split("").map(Number);
  const sum = digits
    .slice(0, 9)
    .reduce((total, digit, index) => total + digit * (10 - index), 0);
  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;

  return digits[9] === checkDigit;
}

export const nationalCodeSchema = z
  .string()
  .transform(toAsciiDigits)
  .pipe(
    z
      .string()
      .min(1, "کد ملی را وارد کنید.")
      .superRefine((code, ctx) => {
        if (code.length === 0) return;

        if (!/^\d{10}$/.test(code)) {
          ctx.addIssue({
            code: "custom",
            message: "کد ملی باید ۱۰ رقم باشد.",
          });
          return;
        }

        if (!isValidIranianNationalCode(code)) {
          ctx.addIssue({ code: "custom", message: "کد ملی معتبر نیست." });
        }
      }),
  );
