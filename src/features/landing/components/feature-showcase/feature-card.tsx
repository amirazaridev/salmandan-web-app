import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/shared/lib/utils";
import type { Feature } from "../../constants";

type FeatureCardVariant = "slide" | "tile";

const BASE_CLASSES =
  "rounded-card to-primary-50/50 relative flex min-h-37.5 items-center gap-4 overflow-hidden border border-white/70 bg-linear-to-b from-white/85 via-white/70 px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(147,197,253,0.45)] backdrop-blur-xl backdrop-saturate-150 will-change-transform backface-hidden ease-standard transition duration-300";

const VARIANT_CLASSES: Record<FeatureCardVariant, string> = {
  slide: "md:mx-auto md:max-w-2xl",
  tile: "shadow-card min-h-44 flex-col-reverse items-start gap-5 px-6 py-7 hover:-translate-y-1 hover:shadow-lg",
};

export function FeatureCard({
  feature,
  variant,
}: {
  feature: Feature;
  variant: FeatureCardVariant;
}) {
  return (
    <div className={cn(BASE_CLASSES, VARIANT_CLASSES[variant])}>
      <div className="min-w-0 flex-1">
        <h2 className="text-foreground-strong text-lg leading-snug font-bold md:text-xl">
          {feature.title}
        </h2>
        <p className="text-foreground-strong/75 mt-2 max-w-50 text-xs leading-relaxed md:max-w-none md:text-sm">
          {feature.description}
        </p>
      </div>

      <div className="text-primary-500 bg-primary-50/50 relative flex shrink-0 items-center justify-center rounded-2xl p-2 shadow-xs ring-1 ring-white/70 md:rounded-3xl md:p-3">
        <HugeiconsIcon icon={feature.icon} className="size-12 md:size-14" />
      </div>
    </div>
  );
}
