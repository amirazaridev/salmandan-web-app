import * as React from "react"
import { cn } from "cn"

function GlassCard({
  className,
  glass = "default",
  ...props
}: React.ComponentProps<"div"> & {
  glass?: "default" | "soft"
}) {
  return (
    <div
      data-slot="glass-card"
      data-glass={glass}
      className={cn(
        "relative overflow-hidden rounded-card border border-white/40",
        "backdrop-blur-2xl",
        "shadow-lg",
        glass === "default"
          ? "bg-linear-to-b from-primary-50/50 via-primary-100/10 to-primary-100/80"
          : "bg-linear-to-b from-white/65 via-white/40 to-primary-100/40",
        className
      )}
      {...props}
    />
  )
}

export { GlassCard }
