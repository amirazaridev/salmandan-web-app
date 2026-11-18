import * as React from "react";
import { cn } from "@/shared/lib/utils";

function GlassCard({
  className,
  glass = "default",
  ...props
}: React.ComponentProps<"div"> & {
  glass?: "default" | "soft";
}) {
  return (
    <div
      data-slot="glass-card"
      data-glass={glass}
      className={cn(
        "rounded-card relative overflow-hidden border border-white/40",
        "backdrop-blur-2xl",
        "shadow-lg",
        glass === "default"
          ? "from-primary-50/50 via-primary-100/10 to-primary-100/80 bg-linear-to-b"
          : "to-primary-100/40 bg-linear-to-b from-white/65 via-white/40",
        className,
      )}
      {...props}
    />
  );
}

export { GlassCard };
