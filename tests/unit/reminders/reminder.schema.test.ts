import { describe, expect, it } from "vitest";

import {
  reminderContentSchema,
  reminderFormSchema,
} from "@/features/reminders/schemas/reminder.schema";

const validContent = {
  title: "قرص فشار خون",
  description: "یک قرص بعد از ناهار",
  category: "pill",
};

const validForm = {
  ...validContent,
  hour: "8",
  minute: "30",
  range: "week",
};

function firstMessage(result: {
  success: boolean;
  error?: { issues: { message: string }[] };
}) {
  return result.success ? undefined : result.error?.issues[0]?.message;
}

describe("reminderContentSchema", () => {
  it("accepts valid content and trims fields", () => {
    const parsed = reminderContentSchema.safeParse({
      ...validContent,
      title: "  قرص فشار خون  ",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.title).toBe("قرص فشار خون");
    }
  });

  it("requires a title of 2 to 60 characters", () => {
    expect(
      reminderContentSchema.safeParse({ ...validContent, title: "a" }).success,
    ).toBe(false);
    expect(
      reminderContentSchema.safeParse({
        ...validContent,
        title: "a".repeat(60),
      }).success,
    ).toBe(true);
    expect(
      reminderContentSchema.safeParse({
        ...validContent,
        title: "a".repeat(61),
      }).success,
    ).toBe(false);
  });

  it("limits the optional description to 200 characters", () => {
    expect(
      reminderContentSchema.safeParse({
        ...validContent,
        description: "a".repeat(200),
      }).success,
    ).toBe(true);
    expect(
      reminderContentSchema.safeParse({
        ...validContent,
        description: "a".repeat(201),
      }).success,
    ).toBe(false);
    expect(
      reminderContentSchema.safeParse({
        title: "قرص",
        category: "pill",
      }).success,
    ).toBe(true);
  });

  it("requires a category", () => {
    expect(
      reminderContentSchema.safeParse({ ...validContent, category: "" })
        .success,
    ).toBe(false);
  });
});

describe("reminderFormSchema", () => {
  it("accepts valid time and range values", () => {
    expect(reminderFormSchema.safeParse(validForm).success).toBe(true);
    expect(
      reminderFormSchema.safeParse({ ...validForm, hour: "0", minute: "0" })
        .success,
    ).toBe(true);
    expect(
      reminderFormSchema.safeParse({ ...validForm, hour: "23", minute: "59" })
        .success,
    ).toBe(true);
  });

  it("rejects out-of-range hour and minute", () => {
    expect(
      firstMessage(reminderFormSchema.safeParse({ ...validForm, hour: "24" })),
    ).toBe("ساعت باید بین ۰ تا ۲۳ باشد.");
    expect(
      firstMessage(
        reminderFormSchema.safeParse({ ...validForm, minute: "60" }),
      ),
    ).toBe("دقیقه باید بین ۰ تا ۵۹ باشد.");
    expect(
      reminderFormSchema.safeParse({ ...validForm, hour: "" }).success,
    ).toBe(false);
    expect(
      reminderFormSchema.safeParse({ ...validForm, minute: "abc" }).success,
    ).toBe(false);
  });

  it("accepts only known ranges", () => {
    expect(
      reminderFormSchema.safeParse({ ...validForm, range: "day" }).success,
    ).toBe(true);
    expect(
      reminderFormSchema.safeParse({ ...validForm, range: "month" }).success,
    ).toBe(true);
    expect(
      reminderFormSchema.safeParse({ ...validForm, range: "year" }).success,
    ).toBe(false);
  });
});
