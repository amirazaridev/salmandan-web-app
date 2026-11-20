import * as React from "react";
import { cn } from "@/shared/lib/utils";

function GlassCard({
  className,
  glass = "default",
  ...props
}: React.ComponentProps<"div"> & {
  glass?: "default" | "soft" | "card";
}) {
  return (
    <div
      data-slot="glass-card"
      data-glass={glass}
      className={cn(
        "rounded-card relative overflow-hidden border border-white/40",
        "backdrop-blur-2xl backdrop-saturate-150",
        glass === "card"
          ? [
              "border-white/60",
              "to-primary-100/45 bg-linear-to-b from-white/80 via-white/50",
              "shadow-[0_10px_34px_-14px_rgb(37_99_235/0.35),inset_0_1px_0_rgb(255_255_255/0.75)]",
            ]
          : "shadow-lg",
        glass === "default" &&
          "from-primary-50/50 via-primary-100/10 to-primary-100/80 bg-linear-to-b",
        glass === "soft" &&
          "to-primary-100/40 bg-linear-to-b from-white/65 via-white/40",
        className,
      )}
      {...props}
    />
  );
}

export { GlassCard };
