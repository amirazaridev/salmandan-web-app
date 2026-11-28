import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ProfileView } from "@/features/profile/components/profile-view";
import { getCurrentUser } from "@/shared/lib/current-user";

export const metadata: Metadata = {
  title: "پروفایل",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return <ProfileView user={user} />;
}
