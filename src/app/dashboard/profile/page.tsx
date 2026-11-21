import type { Metadata } from "next";

import { ProfileView } from "@/features/profile/components/profile-view";
import { HomeHeader } from "@/features/overview/components/home-header";

export const metadata: Metadata = {
  title: "پروفایل | سامانه خودمراقبتی",
};

export default function ProfilePage() {
  return (
    <>
      <HomeHeader />
      <ProfileView />;
    </>
  );
}
