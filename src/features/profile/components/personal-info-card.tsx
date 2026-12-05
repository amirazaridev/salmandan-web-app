import { HugeiconsIcon } from "@hugeicons/react";
import { UserEditIcon } from "@hugeicons/core-free-icons";
import type { Control } from "react-hook-form";

import { PersonalInfoFields } from "@/features/profile/components/personal-info-fields";
import { ProfileInfoRow } from "@/features/profile/components/profile-info-row";
import { displayAge, labelFor } from "@/features/profile/domain/profile-values";
import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import { genderOptions } from "@/shared/constants/profile-options";
import { GlassCard } from "@/shared/components/ui/glass-card";

type PersonalInfoCardProps = {
  control: Control<ProfileValues>;
  values: ProfileValues;
  nationalCode: string;
  editing: boolean;
  onRequestEdit: () => void;
  onGenderChange?: (value: string) => void;
};

export function PersonalInfoCard({
  control,
  values,
  nationalCode,
  editing,
  onRequestEdit,
  onGenderChange,
}: PersonalInfoCardProps) {
  const rows = [
    { label: "نام و نام خانوادگی", value: values.fullName },
    {
      label: "سن",
      value: values.age === "" ? "سن ثبت نشده" : displayAge(Number(values.age)),
    },
    { label: "جنسیت", value: labelFor(genderOptions, values.gender || null) },
    { label: "شماره تماس", value: values.phone },
    { label: "نشانی", value: values.address },
  ];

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
        {editing ? (
          <PersonalInfoFields
            control={control}
            onGenderChange={onGenderChange}
          />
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

        <ProfileInfoRow label="کد ملی" value={nationalCode} />
      </GlassCard>
    </section>
  );
}
