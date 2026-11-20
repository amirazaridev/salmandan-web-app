import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";

import { GlassCard } from "@/shared/ui/glass-card";

type ComingSoonProps = {
  title: string;
  description: string;
  icon: React.ComponentProps<typeof HugeiconsIcon>["icon"];
};

export function ComingSoon({ title, description, icon }: ComingSoonProps) {
  return (
    <main className="flex flex-col gap-5 px-4 pt-10">
      <div className="text-center">
        <h1 className="text-foreground-strong text-2xl font-bold">{title}</h1>
        <p className="text-subtle-foreground mt-2 text-sm">{description}</p>
      </div>

      <GlassCard
        glass="card"
        className="flex flex-col items-center gap-3 px-6 py-12 text-center"
      >
        <span className="bg-primary-100/70 text-primary-600 flex size-16 items-center justify-center rounded-full">
          <HugeiconsIcon icon={icon} className="size-8" strokeWidth={1.6} />
        </span>
        <h2 className="text-foreground-strong text-lg font-bold">
          این بخش به‌زودی فعال می‌شود
        </h2>
        <p className="text-subtle-foreground max-w-64 text-xs leading-relaxed">
          در حال آماده‌سازی این قسمت هستیم. فعلاً می‌توانید از صفحه خانه استفاده
          کنید.
        </p>
      </GlassCard>
    </main>
  );
}
