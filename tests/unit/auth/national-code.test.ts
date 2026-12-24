import { describe, expect, it } from "vitest";

import {
  isValidIranianNationalCode,
  nationalCodeSchema,
  toAsciiDigits,
} from "@/features/auth/schemas/national-code";

function firstIssueMessage(value: string): string | undefined {
  const parsed = nationalCodeSchema.safeParse(value);
  return parsed.success ? undefined : parsed.error.issues[0]?.message;
}

describe("isValidIranianNationalCode", () => {
  it("accepts codes with a valid check digit", () => {
    expect(isValidIranianNationalCode("1234567891")).toBe(true);
    expect(isValidIranianNationalCode("1330011104")).toBe(true);
  });

  it("rejects codes with a wrong check digit", () => {
    expect(isValidIranianNationalCode("1234567890")).toBe(false);
  });

  it("rejects repeated digits and wrong lengths", () => {
    expect(isValidIranianNationalCode("1111111111")).toBe(false);
    expect(isValidIranianNationalCode("2222222222")).toBe(false);
    expect(isValidIranianNationalCode("123456789")).toBe(false);
    expect(isValidIranianNationalCode("12345678911")).toBe(false);
  });

  it("rejects non-digit characters", () => {
    expect(isValidIranianNationalCode("12345678ab")).toBe(false);
    expect(isValidIranianNationalCode("")).toBe(false);
  });

  it("accepts Persian digits", () => {
    expect(isValidIranianNationalCode("۱۲۳۴۵۶۷۸۹۱")).toBe(true);
    expect(isValidIranianNationalCode("۱۲۳۴۵۶۷۸۹۰")).toBe(false);
  });
});

describe("nationalCodeSchema", () => {
  it("normalizes Persian digits to ASCII", () => {
    expect(nationalCodeSchema.parse("۱۲۳۴۵۶۷۸۹۱")).toBe("1234567891");
  });

  it("reports a required message for an empty value", () => {
    expect(firstIssueMessage("")).toBe("کد ملی را وارد کنید.");
  });

  it("reports a length message for non-10-digit values", () => {
    expect(firstIssueMessage("12345")).toBe("کد ملی باید ۱۰ رقم باشد.");
  });

  it("reports an invalid-code message for a bad check digit", () => {
    expect(firstIssueMessage("1234567890")).toBe("کد ملی معتبر نیست.");
  });

  it("re-exports the digit normalizer", () => {
    expect(toAsciiDigits).toBeTypeOf("function");
  });
});
