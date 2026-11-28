import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ProfileView } from "@/features/profile/components/profile-view";
import { getCurrentUser } from "@/server/auth/session";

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
