import { cn } from "@/shared/lib/utils";

const BASE_GLOW_CLASSES = "absolute rounded-full";

/** هر دایره‌ی تزئینی؛ ترتیب آرایه همان ترتیب لایه‌هاست. */
const GLOWS = [
  {
    id: "mobile-outer",
    className:
      "-top-35 -left-38 z-9 size-80 border bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(239,246,255,0.78)_25%,rgba(191,219,254,0.58)_60%,rgba(96,165,250,0.48)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),inset_0_-12px_30px_rgba(37,99,235,0.12),0_12px_40px_rgba(37,99,235,0.12)] backdrop-blur-xs backdrop-saturate-150 md:hidden",
  },
  {
    id: "mobile-inner",
    className:
      "-top-35 -left-38 z-10 size-70 border bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.88)_0%,rgba(239,246,255,0.68)_30%,rgba(191,219,254,0.48)_65%,rgba(96,165,250,0.35)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.95),inset_0_-8px_24px_rgba(37,99,235,0.10),0_4px_24px_rgba(96,165,250,0.10)] backdrop-blur-xs backdrop-saturate-200 md:hidden",
  },
  {
    id: "desktop-top-left",
    className:
      "-top-52 -left-44 z-0 hidden size-128 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.9)_0%,rgba(239,246,255,0.7)_30%,rgba(191,219,254,0.5)_65%,rgba(96,165,250,0.35)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),0_20px_60px_rgba(37,99,235,0.10)] backdrop-blur-xs backdrop-saturate-150 md:block",
  },
  {
    id: "desktop-bottom-right",
    className:
      "-right-44 -bottom-56 z-0 hidden size-112 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.85)_0%,rgba(239,246,255,0.6)_35%,rgba(191,219,254,0.42)_70%,rgba(96,165,250,0.3)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.85),0_20px_60px_rgba(37,99,235,0.10)] backdrop-blur-xs backdrop-saturate-150 md:block",
  },
] as const;

/** دایره‌های نورانی تزئینی پس‌زمینه (فقط ظاهری؛ از دید screen reader پنهان). */
export function LandingBackdrop() {
  return (
    <>
      {GLOWS.map((glow) => (
        <div
          key={glow.id}
          aria-hidden="true"
          className={cn(BASE_GLOW_CLASSES, glow.className)}
        />
      ))}
    </>
  );
}
