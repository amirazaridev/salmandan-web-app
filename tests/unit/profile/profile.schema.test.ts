import { describe, expect, it } from "vitest";

import { profileSchema } from "@/features/profile/schemas/profile.schema";

const emptyOptional = {
  fullName: "زهرا محمدی",
  age: "",
  gender: "" as const,
  cancerType: "",
  treatmentStage: "",
  phone: "",
  address: "",
};

function parse(overrides: Record<string, unknown>) {
  return profileSchema.safeParse({ ...emptyOptional, ...overrides });
}

describe("profileSchema", () => {
  it("accepts empty optional fields and trims the full name", () => {
    const parsed = profileSchema.safeParse({
      ...emptyOptional,
      fullName: "  زهرا محمدی  ",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("زهرا محمدی");
    }
  });

  it("requires a full name", () => {
    expect(parse({ fullName: "" }).success).toBe(false);
  });

  it("validates age when provided and allows an empty value", () => {
    expect(parse({ age: "1" }).success).toBe(true);
    expect(parse({ age: "120" }).success).toBe(true);
    expect(parse({ age: "0" }).success).toBe(false);
    expect(parse({ age: "121" }).success).toBe(false);
    expect(parse({ age: "12a" }).success).toBe(false);
  });

  it("validates gender, cancer type, and treatment stage options", () => {
    expect(parse({ gender: "female" }).success).toBe(true);
    expect(parse({ gender: "male" }).success).toBe(true);
    expect(parse({ gender: "other" }).success).toBe(false);

    expect(parse({ cancerType: "breast" }).success).toBe(true);
    expect(parse({ cancerType: "other" }).success).toBe(false);

    expect(parse({ treatmentStage: "post" }).success).toBe(true);
    expect(parse({ treatmentStage: "other" }).success).toBe(false);
  });

  it("validates the phone number pattern", () => {
    expect(parse({ phone: "09121234567" }).success).toBe(true);
    expect(parse({ phone: "0912123456" }).success).toBe(false);
    expect(parse({ phone: "9121234567" }).success).toBe(false);
    expect(parse({ phone: "0912abc4567" }).success).toBe(false);
  });

  it("limits the address length to 500 characters", () => {
    expect(parse({ address: "a".repeat(500) }).success).toBe(true);
    expect(parse({ address: "a".repeat(501) }).success).toBe(false);
  });
});
