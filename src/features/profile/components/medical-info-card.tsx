import { HugeiconsIcon } from "@hugeicons/react";
import { StethoscopeIcon } from "@hugeicons/core-free-icons";
import type { Control } from "react-hook-form";

import { MedicalInfoFields } from "@/features/profile/components/medical-info-fields";
import { ProfileInfoRow } from "@/features/profile/components/profile-info-row";
import { labelFor } from "@/features/profile/domain/profile-values";
import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import {
  cancerTypeOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import { GlassCard } from "@/shared/components/ui/glass-card";

type MedicalInfoCardProps = {
  control: Control<ProfileValues>;
  values: ProfileValues;
  editing: boolean;
  onRequestEdit: () => void;
};

export function MedicalInfoCard({
  control,
  values,
  editing,
  onRequestEdit,
}: MedicalInfoCardProps) {
  const rows = [
    {
      label: "نوع سرطان",
      value: labelFor(cancerTypeOptions, values.cancerType || null),
    },
    {
      label: "مرحله درمان",
      value: labelFor(treatmentStageOptions, values.treatmentStage || null),
    },
  ];

  return (
    <section aria-labelledby="medical-info-title" className="space-y-3">
      <div className="from-primary-100/90 to-primary-100/40 rounded-pill flex items-center justify-between gap-3 border border-white/70 bg-linear-to-l px-5 py-3 shadow-xs">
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
        {editing ? (
          <MedicalInfoFields control={control} />
        ) : (
          rows.map((row) => (
            <ProfileInfoRow
              key={row.label}
              label={row.label}
              value={row.value}
              onEdit={onRequestEdit}
            />
          ))
        )}
      </GlassCard>
    </section>
  );
}
