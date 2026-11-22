import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SymptomsFlow } from "@/features/symptoms/components/symptoms-flow";
import { getToken } from "@/shared/lib/api-server";

export const metadata: Metadata = {
  title: "حال امروز | سامانه خودمراقبتی",
  description: "ثبت وضعیت و علائم روزانه بهصورت ساده و گامبهگام",
};

export default async function SymptomsPage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  return <SymptomsFlow />;
}
