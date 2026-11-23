import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AmbulanceIcon,
  PhoneCallIcon,
} from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import Image from "next/image";
import { AspectRatio } from "@/shared/ui/aspect-ratio";

export const metadata: Metadata = {
  title: "تماس اضطراری",
  description: "دسترسی سریع به پرستار و اورژانس ۱۱۵ در لحظات اضطراری",
};

/** Only expose a nurse call button when a real number is configured. */
function nursePhoneHref(): string | null {
  const configured = process.env.NEXT_PUBLIC_NURSE_PHONE?.trim();
  if (!configured) return null;

  const normalized = configured.replace(/[^\d+]/g, "");
  if (!/^\+?\d{7,15}$/.test(normalized)) return null;

  return `tel:${normalized}`;
}

export default function EmergencyPage() {
  const nursePhone = nursePhoneHref();

  return (
    <main className="mx-auto flex w-full flex-col gap-5 px-4 pt-5 pb-4 sm:gap-6 md:px-6 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:pt-8">
      <AspectRatio ratio={16 / 11} className="mx-auto w-full max-w-sm overflow-hidden rounded-card bg-muted lg:mx-0 lg:max-w-none">
        <Image
          className="object-cover"
          fill
          alt="emergency"
          src="/images/emergency.png"
        />
      </AspectRatio>

      <div className="flex flex-col gap-5 sm:gap-6">
        <section className="text-center lg:text-right">
          <Badge variant="destructive" className="mb-3 px-3 text-xs">
            کمک فوری
          </Badge>
          <h1 className="text-foreground-strong text-2xl font-bold lg:text-3xl">
            آیا حالتان خوب نیست؟
          </h1>
          <p className="text-subtle-foreground mx-auto mt-2 max-w-xs text-sm leading-relaxed lg:mx-0 lg:max-w-md lg:text-base">
            اگر احساس ناخوشی میکنید، همین حالا تماس بگیرید. ما در کنار شما هستیم.
          </p>
        </section>

        <GlassCard glass="card" className="w-full px-4 py-5 sm:px-5 sm:py-6">
          <div className="flex flex-col gap-3.5">
            {nursePhone ? (
              <Button
                asChild
                variant="success"
                size="full"
                className="h-16 gap-3 text-lg lg:h-18 lg:text-xl"
              >
                <a href={nursePhone}>
                  <HugeiconsIcon
                    icon={PhoneCallIcon}
                    className="size-6"
                    strokeWidth={1.9}
                  />
                  تماس با پرستار
                </a>
              </Button>
            ) : (
              <div
                role="status"
                className="text-subtle-foreground rounded-2xl px-3 py-2 text-center text-xs leading-relaxed"
              >
                شماره پرستار فعلاً در دسترس نیست. در صورت نیاز با اورژانس ۱۱۵ تماس
                بگیرید.
              </div>
            )}

            {nursePhone ? (
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="bg-divider h-px flex-1" />
                <span className="text-subtle-foreground text-xs">یا</span>
                <span className="bg-divider h-px flex-1" />
              </div>
            ) : null}

            <Button
              asChild
              variant="emergency"
              size="full"
              className="h-16 gap-3 text-lg lg:h-18 lg:text-xl"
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

        <p className="text-subtle-foreground text-center text-xs leading-relaxed lg:text-right">
          در صورتی که جان شما در خطر است، بلافاصله با اورژانس ۱۱۵ تماس بگیرید.
        </p>
      </div>
    </main>
  );
}
