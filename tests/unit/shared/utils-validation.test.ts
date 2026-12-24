import { describe, expect, it } from "vitest";
import { z } from "zod";

import {
  cancerOptionsForGender,
  cancerTypeOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import { toFieldErrors, toZodFieldErrors } from "@/shared/lib/form-errors";
import {
  isOptionValue,
  labelForValue,
  resolveOptionValue,
} from "@/shared/lib/select-options";
import { toAsciiDigits } from "@/shared/lib/utils";
import { ROUTES } from "@/shared/constants/routes";
import { isDayKey, isNumericId, toNumericId } from "@/shared/lib/validation";
import { isNavItemActive } from "@/shared/lib/utils";

describe("toAsciiDigits", () => {
  it("converts Persian and Arabic-Indic digits to ASCII", () => {
    expect(toAsciiDigits("۱۲۳۴۵۶۷۸۹۰")).toBe("1234567890");
    expect(toAsciiDigits("١٢٣")).toBe("123");
    expect(toAsciiDigits("ساعت ۱۲:۳۰")).toBe("ساعت 12:30");
  });

  it("leaves ASCII text untouched", () => {
    expect(toAsciiDigits("code-123")).toBe("code-123");
  });
});

describe("isNavItemActive", () => {
  it("matches the dashboard home exactly", () => {
    expect(isNavItemActive(ROUTES.home, "/dashboard")).toBe(true);
    expect(isNavItemActive(ROUTES.home, "/dashboard/reminders")).toBe(false);
  });

  it("matches nested routes by prefix for other items", () => {
    expect(isNavItemActive(ROUTES.education, "/dashboard/education")).toBe(
      true,
    );
    expect(isNavItemActive(ROUTES.education, "/dashboard/education/slug")).toBe(
      true,
    );
    expect(isNavItemActive(ROUTES.education, "/dashboard/reminders")).toBe(
      false,
    );
  });
});

describe("validation helpers", () => {
  it("recognizes day keys", () => {
    expect(isDayKey("2026-12-16")).toBe(true);
    expect(isDayKey("2026-1-1")).toBe(false);
    expect(isDayKey("16-12-2026")).toBe(false);
  });

  it("recognizes numeric ids", () => {
    expect(isNumericId("123")).toBe(true);
    expect(isNumericId("12a")).toBe(false);
    expect(isNumericId("")).toBe(false);
  });

  it("parses positive integer ids only", () => {
    expect(toNumericId("12")).toBe(12);
    expect(toNumericId(5)).toBe(5);
    expect(toNumericId("0")).toBeNull();
    expect(toNumericId("-3")).toBeNull();
    expect(toNumericId("1.5")).toBeNull();
    expect(toNumericId(2.5)).toBeNull();
    expect(toNumericId("abc")).toBeNull();
  });
});

describe("form error helpers", () => {
  it("maps the first Zod issue per top-level field", () => {
    const schema = z.object({
      title: z.string().min(3, "too short"),
      count: z.number().min(1, "min 1"),
    });
    const parsed = schema.safeParse({ title: "a", count: 0 });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(toZodFieldErrors(parsed.error)).toEqual({
        title: "too short",
        count: "min 1",
      });
    }
  });

  it("uses the first path segment for nested issues", () => {
    const schema = z.object({
      user: z.object({ name: z.string().min(1, "name required") }),
    });
    const parsed = schema.safeParse({ user: { name: "" } });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(toZodFieldErrors(parsed.error)).toEqual({ user: "name required" });
    }
  });

  it("normalizes field error lists and renames mapped fields", () => {
    expect(
      toFieldErrors(
        {
          title: ["first", "second"],
          note: undefined,
          legacy: "old message",
        },
        { legacy: "note" },
      ),
    ).toEqual({ title: "first", note: "old message" });
    expect(toFieldErrors(null)).toEqual({});
  });
});

describe("select option helpers", () => {
  const options = [
    { value: "breast", label: "سرطان پستان" },
    { value: "post", label: "دوره مراقبت‌های پس از درمان" },
  ];

  it("finds labels by value", () => {
    expect(labelForValue(options, "breast")).toBe("سرطان پستان");
    expect(labelForValue(options, "missing")).toBeNull();
    expect(labelForValue(options, "")).toBeNull();
    expect(labelForValue(options, null)).toBeNull();
  });

  it("checks whether a value is one of the options", () => {
    expect(isOptionValue(options, "post")).toBe(true);
    expect(isOptionValue(options, "other")).toBe(false);
    expect(isOptionValue(options, "")).toBe(false);
    expect(isOptionValue(options, null)).toBe(false);
  });

  it("resolves values by value, label, or legacy label without parentheses", () => {
    expect(resolveOptionValue(options, "breast")).toBe("breast");
    expect(resolveOptionValue(options, " سرطان پستان ")).toBe("breast");
    expect(
      resolveOptionValue(options, "دوره مراقبت‌های پس از درمان (تکمیل شده)"),
    ).toBe("post");
    expect(resolveOptionValue(options, "unknown")).toBe("");
    expect(resolveOptionValue(options, null)).toBe("");
  });
});

describe("profile options", () => {
  it("filters cancer types by gender", () => {
    expect(
      cancerOptionsForGender("female").map((option) => option.value),
    ).toEqual(["breast", "urinary"]);
    expect(
      cancerOptionsForGender("male").map((option) => option.value),
    ).toEqual(["prostate", "urinary"]);
  });

  it("returns every cancer type when gender is unknown", () => {
    expect(cancerOptionsForGender(null)).toEqual(cancerTypeOptions);
    expect(cancerOptionsForGender("other")).toEqual(cancerTypeOptions);
  });

  it("exposes both treatment stages", () => {
    expect(treatmentStageOptions.map((option) => option.value)).toEqual([
      "active",
      "post",
    ]);
  });
});
