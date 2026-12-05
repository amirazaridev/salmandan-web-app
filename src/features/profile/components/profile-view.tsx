"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { LogoutButton } from "@/features/auth/components/logout-button";
import { updateProfileAction } from "@/features/profile/actions/update-profile";
import { MedicalInfoCard } from "@/features/profile/components/medical-info-card";
import { PersonalInfoCard } from "@/features/profile/components/personal-info-card";
import { PrivacyNotice } from "@/features/profile/components/privacy-notice";
import { ProfileIdentityCard } from "@/features/profile/components/profile-identity-card";
import {
  displayAge,
  labelFor,
  toProfileValues,
  type SessionUser,
} from "@/features/profile/domain/profile-values";
import {
  profileSchema,
  type ProfileValues,
} from "@/features/profile/schemas/profile.schema";
import { genderOptions } from "@/shared/constants/profile-options";
import { Button } from "@/shared/components/ui/button";
import { Form } from "@/shared/components/ui/form";

export function ProfileView({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toProfileValues(user),
    mode: "onTouched",
  });

  const fullName = useWatch({ control: form.control, name: "fullName" });
  const age = useWatch({ control: form.control, name: "age" });
  const gender = useWatch({ control: form.control, name: "gender" });

  const savedValues = toProfileValues(user);

  const numericAge = age === "" || age === undefined ? null : Number(age);

  async function onSubmit(values: ProfileValues) {
    if (!form.formState.isDirty) return;

    const result = await updateProfileAction(values);

    if (!result.ok) {
      if (result.errors) {
        for (const [field, message] of Object.entries(result.errors)) {
          if (field in values) {
            form.setError(field as keyof ProfileValues, { message });
          }
        }
      }
      toast.error(result.message ?? "ذخیره پروفایل ناموفق بود.");
      return;
    }

    form.reset(values);
    setEditing(false);
    toast.success(result.message ?? "پروفایل به‌روز شد.");
    router.refresh();
  }

  function handleCancel() {
    form.reset();
    setEditing(false);
  }

  function handleGenderChange() {
    form.setValue("cancerType", "", { shouldDirty: true });
    form.clearErrors("cancerType");
  }

  const isSubmitting = form.formState.isSubmitting;
  const showSave = editing && form.formState.isDirty;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <main className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5 md:px-6 md:pt-6 lg:grid lg:grid-cols-12 lg:gap-5 lg:px-8 lg:pt-8">
          <div className="min-w-0 lg:col-span-12">
            <ProfileIdentityCard
              name={fullName ?? ""}
              age={displayAge(numericAge)}
              gender={labelFor(genderOptions, gender || null)}
              fallback={fullName?.trim().charAt(0) || "س"}
              editing={editing}
              onEdit={() => setEditing(true)}
            />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <PersonalInfoCard
              control={form.control}
              values={savedValues}
              nationalCode={user.nationalCode}
              editing={editing}
              onRequestEdit={() => setEditing(true)}
              onGenderChange={handleGenderChange}
            />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <MedicalInfoCard
              control={form.control}
              values={savedValues}
              editing={editing}
              onRequestEdit={() => setEditing(true)}
            />
          </div>

          <div className="min-w-0 lg:col-span-12">
            <PrivacyNotice />
          </div>

          <div className="flex flex-col gap-2.5 pt-1 lg:col-span-12 lg:mx-auto lg:w-80">
            {showSave && (
              <Button
                type="submit"
                variant="primary"
                size="full"
                disabled={isSubmitting}
                aria-label="ذخیره تغییرات"
              >
                <span className="w-full text-center">
                  {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </span>
                <HugeiconsIcon
                  icon={Tick01Icon}
                  size={30}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="absolute inset-e-6 top-1/2 -translate-y-1/2"
                />
              </Button>
            )}

            {editing && (
              <Button
                type="button"
                variant="secondary"
                size="full"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                انصراف
              </Button>
            )}

            <LogoutButton variant="profile" disabled={isSubmitting} />
          </div>
        </main>
      </form>
    </Form>
  );
}
