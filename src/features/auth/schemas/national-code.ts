import { z } from "zod";

const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

// The API folds Persian and Arabic-Indic digits before validating, so the
// client must do the same or a code typed on a Persian keyboard is rejected
// here even though the server would accept it.
export function toAsciiDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const index = persianDigits.indexOf(digit);
    return String(index === -1 ? arabicDigits.indexOf(digit) : index);
  });
}

export function isValidIranianNationalCode(value: string): boolean {
  const code = toAsciiDigits(value);

  if (!/^\d{10}$/.test(code)) return false;
  if (/^(\d)\1{9}$/.test(code)) return false;

  const digits = code.split("").map(Number);
  // Standard Iranian checksum: weights 10..2 on the first nine digits.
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
        // `min` already reports the empty case; avoid a second message here.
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
