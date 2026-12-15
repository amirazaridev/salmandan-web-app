import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ROUTES } from "@/shared/constants/routes";

export default function BackToEducationLink() {
  return (
    <Link
      href={ROUTES.education}
      className="text-primary-700 focus-visible:ring-primary-400/70 hover:text-primary-900 mt-3 inline-flex w-fit items-center gap-1.5 rounded-full py-1 text-xs font-bold transition-colors outline-none focus-visible:ring-2"
    >
      <HugeiconsIcon
        icon={ArrowRight01Icon}
        className="size-4"
        strokeWidth={2.2}
      />
      بازگشت به آموزش‌ها
    </Link>
  );
}
