import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon, ShieldIcon } from "@hugeicons/core-free-icons";

import { profileNotice } from "@/features/profile/data/profile-data";
import { GlassCard } from "@/shared/ui/glass-card";

export function PrivacyNotice() {
  return (
    <GlassCard glass="soft" className="flex items-center gap-3 p-3.5 sm:p-4">
      <span
        aria-hidden="true"
        className="bg-primary-100/80 text-primary-700 flex size-10 shrink-0 items-center justify-center rounded-full"
      >
        <HugeiconsIcon
          icon={ShieldIcon}
          className="size-5"
          strokeWidth={1.8}
        />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-primary-800 flex items-center gap-1.5 text-sm font-bold">
          <HugeiconsIcon
            icon={InformationCircleIcon}
            className="size-4"
            strokeWidth={1.8}
          />
          حفظ حریم خصوصی
        </p>
        <p className="text-subtle-foreground mt-1 text-xs leading-relaxed sm:text-sm">
          {profileNotice}
        </p>
      </div>
    </GlassCard>
  );
}
