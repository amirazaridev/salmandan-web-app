"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

import { MedicalInfoCard } from "@/features/profile/components/medical-info-card";
import { PersonalInfoCard } from "@/features/profile/components/personal-info-card";
import { PrivacyNotice } from "@/features/profile/components/privacy-notice";
import { ProfileIdentityCard } from "@/features/profile/components/profile-identity-card";
import { initialProfileValues } from "@/features/profile/data/profile-data";
import { Button } from "@/shared/ui/button";

export function ProfileView() {
  const [values, setValues] = React.useState(initialProfileValues);
  const [savedValues, setSavedValues] = React.useState(initialProfileValues);
  const [editing, setEditing] = React.useState(false);

  const dirty = Object.keys(initialProfileValues).some(
    (key) => values[key] !== savedValues[key],
  );

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSavedValues(values);
    setEditing(false);
  };

  const handleCancel = () => {
    setValues(savedValues);
    setEditing(false);
  };

  return (
    <main className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5">
      <ProfileIdentityCard
        name={values.name}
        age={values.age}
        gender={values.gender}
        editing={editing}
        onEdit={() => setEditing(true)}
      />
      <PersonalInfoCard
        values={values}
        editing={editing}
        onChange={handleChange}
        onRequestEdit={() => setEditing(true)}
      />
      <MedicalInfoCard
        values={values}
        editing={editing}
        onChange={handleChange}
        onRequestEdit={() => setEditing(true)}
      />
      <PrivacyNotice />

      <div className="flex flex-col gap-2.5 pt-1">
        <Button
          type="button"
          variant="primary"
          size="full"
          disabled={!editing || !dirty}
          onClick={handleSave}
          aria-label="ذخیره تغییرات"
        >
          <span className="w-full text-center">ذخیره تغییرات</span>
          <HugeiconsIcon
            icon={Tick01Icon}
            size={30}
            strokeWidth={2.2}
            aria-hidden="true"
            className="absolute inset-e-6 top-1/2 -translate-y-1/2"
          />
        </Button>

        {editing && (
          <Button
            type="button"
            variant="secondary"
            size="full"
            onClick={handleCancel}
          >
            انصراف
          </Button>
        )}
      </div>
    </main>
  );
}
