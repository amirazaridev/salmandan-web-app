import { HugeiconsIcon } from "@hugeicons/react";
import { StethoscopeIcon } from "@hugeicons/core-free-icons";

import { medicalInfoFields } from "@/features/profile/data/profile-data";
import { ProfileInfoRow } from "@/features/profile/components/profile-info-row";
import { GlassCard } from "@/shared/ui/glass-card";

type MedicalInfoCardProps = {
  values: Record<string, string>;
  editing: boolean;
  onChange: (key: string, value: string) => void;
  onRequestEdit: () => void;
};

export function MedicalInfoCard({
  values,
  editing,
  onChange,
  onRequestEdit,
}: MedicalInfoCardProps) {
  return (
    <section aria-labelledby="medical-info-title" className="space-y-3">
      <div className="from-primary-100/90 to-primary-100/40 flex items-center justify-between gap-3 rounded-pill border border-white/70 bg-linear-to-l px-5 py-3 shadow-xs">
        <h2
          id="medical-info-title"
          className="text-primary-800 text-base font-bold sm:text-lg"
        >
          اطلاعات درمانی
        </h2>
        <span className="text-primary-700" aria-hidden="true">
          <HugeiconsIcon
            icon={StethoscopeIcon}
            className="size-5"
            strokeWidth={1.9}
          />
        </span>
      </div>

      <GlassCard glass="soft" className="divide-primary-100/80 divide-y">
        {medicalInfoFields.map((field) => (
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
