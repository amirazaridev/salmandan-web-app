import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AmbulanceIcon,
  ArrowRight01Icon,
  PhoneCallIcon,
} from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";

export const metadata: Metadata = {
  title: "تماس اضطراری | سامانه خودمراقبتی",
  description: "دسترسی سریع به پرستار و اورژانس ۱۱۵ در لحظات اضطراری",
};

const NURSE_PHONE = "tel:+980000000000";

export default function EmergencyPage() {
  return (
    <main className="flex flex-col gap-5 px-4 pt-5 pb-4 sm:gap-6">
      <div className="flex items-center">
        <Button
          asChild
          variant="secondary"
          size="icon-lg"
          className="xs:size-11 text-primary-700 size-10 border-white/70 bg-white/60 shadow-sm backdrop-blur-xl active:scale-95"
        >
          <Link href="/dashboard" aria-label="بازگشت به خانه">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="size-5.5"
              strokeWidth={2}
            />
          </Link>
        </Button>
      </div>

      <section className="text-center">
        <Badge variant="destructive" className="mb-3 px-3 text-[0.7rem]">
          کمک فوری
        </Badge>
        <h1 className="text-foreground-strong text-2xl font-bold">
          آیا حالتان خوب نیست؟
        </h1>
        <p className="text-subtle-foreground mx-auto mt-2 max-w-xs text-sm leading-relaxed">
          اگر احساس ناخوشی میکنید، همین حالا تماس بگیرید. ما در کنار شما هستیم.
        </p>
      </section>

      <GlassCard glass="card" className="px-4 py-5 sm:px-5 sm:py-6">
        <div className="flex flex-col gap-3.5">
          <Button
            asChild
            variant="success"
            size="full"
            className="h-16 gap-3 text-lg"
          >
            <a href={NURSE_PHONE}>
              <HugeiconsIcon
                icon={PhoneCallIcon}
                className="size-6"
                strokeWidth={1.9}
              />
              تماس با پرستار
            </a>
          </Button>

          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="bg-divider h-px flex-1" />
            <span className="text-subtle-foreground text-xs">یا</span>
            <span className="bg-divider h-px flex-1" />
          </div>

          <Button
            asChild
            variant="emergency"
            size="full"
            className="h-16 gap-3 text-lg"
          >
            <a href="tel:115">
              <HugeiconsIcon
                icon={AmbulanceIcon}
                className="size-6"
                strokeWidth={1.9}
              />
              تماس با اورژانس ۱۱۵
            </a>
          </Button>
        </div>
      </GlassCard>

      <p className="text-subtle-foreground text-center text-xs leading-relaxed">
        در صورتی که جان شما در خطر است، بلافاصله با اورژانس ۱۱۵ تماس بگیرید.
      </p>
    </main>
  );
}
