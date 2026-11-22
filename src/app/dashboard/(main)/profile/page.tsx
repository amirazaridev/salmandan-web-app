import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ProfileView } from "@/features/profile/components/profile-view";
import type { ApiUser } from "@/features/profile/lib/api";
import { ApiError, apiFetch, getToken } from "@/shared/lib/api-server";

export const metadata: Metadata = {
  title: "پروفایل | سامانه خودمراقبتی",
};

export default async function ProfilePage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  let user: ApiUser;
  try {
    user = (await apiFetch<ApiUser>("/me")).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    throw error;
  }

  return <ProfileView user={user} />;
}
