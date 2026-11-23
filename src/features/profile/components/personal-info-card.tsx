import { HugeiconsIcon } from "@hugeicons/react";
import { UserEditIcon } from "@hugeicons/core-free-icons";

import { personalInfoFields } from "@/features/profile/constants";
import { ProfileInfoRow } from "@/features/profile/components/profile-info-row";
import { GlassCard } from "@/shared/ui/glass-card";

type PersonalInfoCardProps = {
  values: Record<string, string>;
  editing: boolean;
  onChange: (key: string, value: string) => void;
  onRequestEdit: () => void;
};

export function PersonalInfoCard({
  values,
  editing,
  onChange,
  onRequestEdit,
}: PersonalInfoCardProps) {
  return (
    <section aria-labelledby="personal-info-title" className="space-y-3">
      <div className="from-primary-100/90 to-primary-100/40 rounded-pill flex items-center justify-between gap-3 border border-white/70 bg-linear-to-l px-5 py-3 shadow-xs">
        <h2
          id="personal-info-title"
          className="text-primary-800 text-base font-bold sm:text-lg"
        >
          اطلاعات شخصی
        </h2>
        <span className="text-primary-700" aria-hidden="true">
          <HugeiconsIcon
            icon={UserEditIcon}
            className="size-5"
            strokeWidth={2}
          />
        </span>
      </div>

      <GlassCard glass="soft" className="divide-primary-100/80 divide-y">
        {personalInfoFields.map((field) => (
          <ProfileInfoRow
            key={field.key}
            field={field}
            value={values[field.key]}
            editing={editing}
            onChange={(value) => onChange(field.key, value)}
            onRequestEdit={onRequestEdit}
          />
        ))}
      </GlassCard>
    </section>
  );
}
