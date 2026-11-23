"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logout01Icon, Tick01Icon } from "@hugeicons/core-free-icons";

import { logoutAction } from "@/features/auth/actions/logout";
import { updateProfileAction } from "@/features/profile/actions/update-profile";
import { MedicalInfoCard } from "@/features/profile/components/medical-info-card";
import { PersonalInfoCard } from "@/features/profile/components/personal-info-card";
import { PrivacyNotice } from "@/features/profile/components/privacy-notice";
import { ProfileIdentityCard } from "@/features/profile/components/profile-identity-card";
import { genderOptions } from "@/features/profile/constants";
import {
  displayAge,
  labelFor,
  toProfileValues,
  type ApiUser,
} from "@/features/profile/lib/api";
import { Button } from "@/shared/ui/button";

export function ProfileView({ user }: { user: ApiUser }) {
  const router = useRouter();
  const initial = toProfileValues(user);
  const [values, setValues] = useState(initial);
  const [savedValues, setSavedValues] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ text: string; ok: boolean } | null>(
    null,
  );
  
  const userVersion = JSON.stringify(user);
  const previousVersion = useRef(userVersion);

  useEffect(() => {
    if (previousVersion.current === userVersion) return;
    previousVersion.current = userVersion;

    const next = toProfileValues(user);
    setValues(next);
    setSavedValues(next);
    setEditing(false);
    setNotice(null);
  }, [userVersion, user]);

  const dirty = Object.keys(savedValues).some(
    (key) => values[key] !== savedValues[key],
  );

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    const result = await updateProfileAction(values);

    if (result.ok) {
      setSavedValues(values);
      setEditing(false);
      setNotice({ text: result.message ?? "پروفایل بهروز شد.", ok: true });
      router.refresh();
    } else {
      setNotice({
        text: result.message ?? "ذخیره پروفایل ناموفق بود.",
        ok: false,
      });
    }

    setSaving(false);
  };

  const handleCancel = () => {
    setValues(savedValues);
    setEditing(false);
    setNotice(null);
  };

  const handleLogout = async () => {
    setSaving(true);
    await logoutAction();
    router.replace("/login");
    router.refresh();
  };

  return (
    <main className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5 md:px-6 md:pt-6 lg:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
      <div className="min-w-0 lg:col-span-12">
        <ProfileIdentityCard
          name={values.fullName}
          age={displayAge(values.age === "" ? null : Number(values.age))}
          gender={labelFor(genderOptions, values.gender || null)}
          fallback={values.fullName.trim().charAt(0) || "س"}
          editing={editing}
          onEdit={() => setEditing(true)}
        />
      </div>

      <div className="min-w-0 lg:col-span-6">
        <PersonalInfoCard
          values={values}
          editing={editing}
          onChange={handleChange}
          onRequestEdit={() => setEditing(true)}
        />
      </div>

      <div className="min-w-0 lg:col-span-6">
        <MedicalInfoCard
          values={values}
          editing={editing}
          onChange={handleChange}
          onRequestEdit={() => setEditing(true)}
        />
      </div>

      <div className="min-w-0 lg:col-span-12">
        <PrivacyNotice />
      </div>

      {notice && (
        <p
          role={notice.ok ? "status" : "alert"}
          className={`rounded-2xl px-3 py-2 text-center text-xs font-bold lg:col-span-12 ${
            notice.ok
              ? "text-success bg-success/10"
              : "text-danger bg-danger/10"
          }`}
        >
          {notice.text}
        </p>
      )}

      <div className="flex flex-col gap-2.5 pt-1 lg:col-span-12 lg:mx-auto lg:w-80">
        <Button
          type="button"
          variant="primary"
          size="full"
          disabled={!editing || !dirty || saving}
          onClick={handleSave}
          aria-label="ذخیره تغییرات"
        >
          <span className="w-full text-center">
            {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </span>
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

        <Button
          type="button"
          variant="secondary"
          size="full"
          disabled={saving}
          onClick={handleLogout}
          className="text-danger hover:text-danger/80 border-danger/25 hover:border-danger/40 mt-1 h-12 gap-2 text-sm"
        >
          <HugeiconsIcon
            icon={Logout01Icon}
            className="size-4.5"
            strokeWidth={1.9}
          />
          <span>خروج از حساب</span>
        </Button>
      </div>
    </main>
  );
}
