import { describe, expect, it } from "vitest";

import { loginSchema } from "@/features/auth/schemas/login.schema";
import {
  signupSchema,
  stepOneSchema,
  stepThreeSchema,
  stepTwoSchema,
} from "@/features/auth/schemas/signup.schema";

const validSignup = {
  nationalCode: "1234567891",
  fullName: "علی رضایی",
  password: "secret123",
  passwordConfirmation: "secret123",
  age: "68",
  gender: "female" as const,
  cancerType: "breast",
  treatmentStage: "active",
};

function firstMessage(result: {
  success: boolean;
  error?: { issues: { message: string; path: PropertyKey[] }[] };
}) {
  if (result.success) return undefined;
  return result.error?.issues[0]?.message;
}

describe("loginSchema", () => {
  it("accepts a valid national code and password", () => {
    const parsed = loginSchema.safeParse({
      nationalCode: "1234567891",
      password: "secret",
    });

    expect(parsed.success).toBe(true);
  });

  it("requires a password", () => {
    const parsed = loginSchema.safeParse({
      nationalCode: "1234567891",
      password: "",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues[0]).toMatchObject({
        path: ["password"],
        message: "رمز عبور را وارد کنید.",
      });
    }
  });

  it("validates the national code", () => {
    const parsed = loginSchema.safeParse({
      nationalCode: "123",
      password: "secret",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues[0]?.path).toEqual(["nationalCode"]);
    }
  });
});

describe("signup step schemas", () => {
  it("validates step one", () => {
    expect(
      stepOneSchema.safeParse({ nationalCode: "1234567891", fullName: "علی" })
        .success,
    ).toBe(true);

    const empty = stepOneSchema.safeParse({
      nationalCode: "1234567891",
      fullName: "",
    });
    expect(firstMessage(empty)).toBe("نام و نام خانوادگی را وارد کنید.");
  });

  it("enforces password length and confirmation", () => {
    expect(
      stepTwoSchema.safeParse({
        password: "12345678",
        passwordConfirmation: "12345678",
      }).success,
    ).toBe(true);

    const short = stepTwoSchema.safeParse({
      password: "1234567",
      passwordConfirmation: "1234567",
    });
    expect(firstMessage(short)).toBe("رمز عبور باید حداقل ۸ کاراکتر باشد.");

    const mismatch = stepTwoSchema.safeParse({
      password: "12345678",
      passwordConfirmation: "12345679",
    });
    expect(mismatch.success).toBe(false);
    if (!mismatch.success) {
      expect(mismatch.error.issues[0]).toMatchObject({
        path: ["passwordConfirmation"],
        message: "رمز عبور و تکرار آن یکسان نیستند.",
      });
    }
  });

  it("validates step three fields", () => {
    const base = {
      age: "68",
      gender: "female" as const,
      cancerType: "breast",
      treatmentStage: "active",
    };

    expect(stepThreeSchema.safeParse(base).success).toBe(true);
    expect(stepThreeSchema.safeParse({ ...base, age: "1" }).success).toBe(true);
    expect(stepThreeSchema.safeParse({ ...base, age: "120" }).success).toBe(
      true,
    );

    expect(firstMessage(stepThreeSchema.safeParse({ ...base, age: "0" }))).toBe(
      "سن باید بین ۱ تا ۱۲۰ باشد.",
    );
    expect(
      firstMessage(stepThreeSchema.safeParse({ ...base, age: "121" })),
    ).toBe("سن باید بین ۱ تا ۱۲۰ باشد.");
    expect(
      firstMessage(stepThreeSchema.safeParse({ ...base, age: "abc" })),
    ).toBe("سن معتبری وارد کنید.");
    expect(
      stepThreeSchema.safeParse({ ...base, gender: "other" }).success,
    ).toBe(false);
    expect(
      firstMessage(stepThreeSchema.safeParse({ ...base, cancerType: "other" })),
    ).toBe("نوع سرطان را انتخاب کنید.");
    expect(
      firstMessage(stepThreeSchema.safeParse({ ...base, treatmentStage: "" })),
    ).toBe("مرحله درمان را انتخاب کنید.");
  });
});

describe("signupSchema", () => {
  it("accepts a complete valid payload", () => {
    const parsed = signupSchema.safeParse(validSignup);

    expect(parsed.success).toBe(true);
  });

  it("validates field rules from every step", () => {
    const shortPassword = signupSchema.safeParse({
      ...validSignup,
      password: "1234567",
      passwordConfirmation: "1234567",
    });
    expect(shortPassword.success).toBe(false);
    if (!shortPassword.success) {
      expect(shortPassword.error.issues[0]?.path).toEqual(["password"]);
    }

    const badAge = signupSchema.safeParse({ ...validSignup, age: "0" });
    expect(badAge.success).toBe(false);
    if (!badAge.success) {
      expect(badAge.error.issues[0]?.path).toEqual(["age"]);
    }
  });

  it("reports an invalid national code on nationalCode", () => {
    const parsed = signupSchema.safeParse({
      ...validSignup,
      nationalCode: "1234567890",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues[0]?.path).toEqual(["nationalCode"]);
    }
  });
});
