import * as React from "react";

import { cn } from "@/shared/lib/utils";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { Skeleton } from "@/shared/components/ui/skeleton";

function SkeletonScreen({
  children,
  className,
  label = "در حال بارگذاری…",
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={className}
    >
      <span className="sr-only">{label}</span>
      {children}
    </main>
  );
}

function SkeletonBlock({
  className,
  ...props
}: React.ComponentProps<typeof Skeleton>) {
  return (
    <Skeleton
      className={cn("bg-primary-200/55 motion-reduce:animate-none", className)}
      {...props}
    />
  );
}

function SkeletonCircle({
  className,
  ...props
}: React.ComponentProps<typeof Skeleton>) {
  return <SkeletonBlock className={cn("rounded-full", className)} {...props} />;
}

function SkeletonPill({
  className,
  ...props
}: React.ComponentProps<typeof Skeleton>) {
  return <SkeletonBlock className={cn("rounded-pill", className)} {...props} />;
}

function SkeletonCard({
  className,
  children,
  glass = "card",
  padded = true,
  ...props
}: React.ComponentProps<typeof GlassCard> & { padded?: boolean }) {
  return (
    <GlassCard
      glass={glass}
      aria-hidden="true"
      className={cn(padded && "xs:p-4 p-3 sm:p-5 lg:p-6", className)}
      {...props}
    >
      {children}
    </GlassCard>
  );
}

export {
  SkeletonBlock,
  SkeletonCard,
  SkeletonCircle,
  SkeletonPill,
  SkeletonScreen,
};
