import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";

const inputVariants = cva(
  [
    "flex w-full min-w-0 border text-base outline-none",
    "transition-[color,box-shadow]",
    "selection:bg-primary selection:text-primary-foreground",
    "file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "focus-visible:ring-[3px]",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default:
          "border-border bg-white/80 shadow-xs placeholder:text-subtle-foreground focus-visible:border-ring focus-visible:ring-ring/30 focus-visible:shadow-focus",
        textPrimary:
          "pe-5 border-white/80 bg-white/80 shadow-[inset_0_1px_3px_rgba(30,64,175,0.06)] placeholder:font-medium placeholder:text-foreground-strong/55 focus-visible:border-primary-400 focus-visible:ring-primary-500/20",
        passwordPrimary:
          "pe-14 border-white/80 bg-white/80 shadow-[inset_0_1px_3px_rgba(30,64,175,0.06)] placeholder:font-medium placeholder:text-foreground-strong/55 focus-visible:border-primary-400 focus-visible:ring-primary-500/20",
      },
      size: {
        sm: "h-10 rounded-3xl px-4 text-sm",
        md: "h-12 rounded-3xl px-4 py-1",
        lg: "h-14 rounded-4xl px-5",
        full: "h-14 w-full rounded-4xl ps-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

const passwordPrimaryClassName =
  "text-primary-600/70 hover:text-primary-700 absolute end-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-white/60";

function Input({
  className,
  type,
  variant = "default",
  size = "md",
  ...props
}: Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(inputVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Input, inputVariants, passwordPrimaryClassName };
