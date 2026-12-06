import type { Metadata } from "next";

import { ProfileView } from "@/features/profile/components/profile-view";
import { requireUser } from "@/server/auth/session";

export const metadata: Metadata = {
  title: "پروفایل",
};

export default async function ProfilePage() {
  const user = await requireUser();

  return <ProfileView user={user} />;
}
