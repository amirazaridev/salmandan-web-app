import type { Metadata } from "next";
import { Pulse01Icon } from "@hugeicons/core-free-icons";

import { ComingSoon } from "@/features/overview/components/coming-soon";

export const metadata: Metadata = {
  title: "علائم | سامانه خودمراقبتی",
};

export default function SymptomsPage() {
  return (
    <ComingSoon
      title="علائم"
      description="ثبت و پیگیری روزانه علائم بیماری"
      icon={Pulse01Icon}
    />
  );
}
