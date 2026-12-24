import { describe, expect, it } from "vitest";

import { coverImageUrl } from "@/features/education/domain/cover-image";

describe("coverImageUrl", () => {
  it("returns undefined for empty values", () => {
    expect(coverImageUrl(null)).toBeUndefined();
    expect(coverImageUrl(undefined)).toBeUndefined();
    expect(coverImageUrl("")).toBeUndefined();
    expect(coverImageUrl("   ")).toBeUndefined();
  });

  it("accepts safe local raster image paths under /images", () => {
    expect(coverImageUrl("/images/education/ravani.png")).toBe(
      "/images/education/ravani.png",
    );
    expect(coverImageUrl("/images/education/zisti.jpg")).toBe(
      "/images/education/zisti.jpg",
    );
    expect(coverImageUrl("/images/cover.WEBP")).toBe("/images/cover.WEBP");
  });

  it("rejects unsafe or unrooted local paths", () => {
    expect(coverImageUrl("images/education/zisti.jpg")).toBeUndefined();
    expect(coverImageUrl("cover.WEBP")).toBeUndefined();
    expect(coverImageUrl("/images/../secret.png")).toBeUndefined();
    expect(coverImageUrl("/other/cover.png")).toBeUndefined();
    expect(coverImageUrl("//evil.example.com/cover.png")).toBeUndefined();
  });

  it("keeps absolute http(s) image URLs intact", () => {
    expect(
      coverImageUrl("https://cdn.example.com/assets/education/manavi.png"),
    ).toBe("https://cdn.example.com/assets/education/manavi.png");
    expect(
      coverImageUrl("http://cdn.example.com/a/ejtemai.webp?size=large"),
    ).toBe("http://cdn.example.com/a/ejtemai.webp?size=large");
  });

  it("rejects non-image extensions and non-http protocols", () => {
    expect(coverImageUrl("/images/cover.svg")).toBeUndefined();
    expect(coverImageUrl("/images/cover.txt")).toBeUndefined();
    expect(
      coverImageUrl("https://cdn.example.com/assets/cover"),
    ).toBeUndefined();
    expect(coverImageUrl("ftp://cdn.example.com/cover.png")).toBeUndefined();
    expect(coverImageUrl("javascript:alert(1)//cover.png")).toBeUndefined();
  });

  it("returns undefined for malformed URLs", () => {
    expect(coverImageUrl("http://[broken")).toBeUndefined();
  });
});
