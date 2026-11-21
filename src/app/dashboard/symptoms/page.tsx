import type { Metadata } from "next";

import { SymptomsFlow } from "@/features/symptoms/components/symptoms-flow";

export const metadata: Metadata = {
  title: "حال امروز | سامانه خودمراقبتی",
  description: "ثبت وضعیت و علائم روزانه بهصورت ساده و گامبهگام",
};

export default function SymptomsPage() {
  return <SymptomsFlow />;
}
