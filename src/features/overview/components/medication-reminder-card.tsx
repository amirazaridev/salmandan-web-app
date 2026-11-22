import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Clock01Icon,
  Notification03Icon,
} from "@hugeicons/core-free-icons";

import { AspectRatio } from "@/shared/ui/aspect-ratio";
import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { medications } from "@/features/overview/data/home-data";

export function MedicationReminderCard() {
  return (
    <GlassCard glass="card" className="xs:p-4 p-3 sm:p-5">
      <div className="xs:flex-row xs:items-center flex flex-col gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-start gap-2">
            <span className="bg-primary-100/70 text-primary-700 flex size-8 items-center justify-center rounded-full">
              <HugeiconsIcon
                icon={Notification03Icon}
                className="size-4.5"
                strokeWidth={1.8}
              />
            </span>
            <h2 className="text-foreground-strong text-base font-bold sm:text-lg">
              یادآوری داروها
            </h2>
          </div>

          <div className="border-primary-200/60 divide-primary-200/50 mt-3 divide-y border-t">
            {medications.map((medication) => (
              <div
                key={medication.name}
                className="xs:gap-2.5 flex items-center gap-2 py-2.5"
              >
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="text-primary-600 size-4.5 shrink-0"
                  strokeWidth={1.8}
                />
                <span className="text-foreground-strong min-w-0 flex-1 truncate text-xs font-semibold">
                  {medication.name}
                </span>
                <span
                  aria-hidden="true"
                  className="bg-primary-200/70 h-4 w-px shrink-0"
                />
                <span className="text-subtle-foreground xs:text-[0.7rem] shrink-0 text-[0.68rem]">
                  ساعت {medication.time} {medication.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-xs:flex-row-reverse xs:w-25 xs:shrink-0 xs:flex-col xs:items-stretch flex items-center gap-3 sm:w-28">
          <div className="xs:w-full w-16 shrink-0">
            <AspectRatio
              ratio={1}
              className="from-primary-50/20 to-primary-100/30 relative w-full overflow-hidden rounded-2xl bg-linear-to-b"
            >
              <Image
                src="/images/Pill.png"
                alt="یادآوری مصرف دارو"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 23.75rem) 4rem, 7rem"
                className="object-contain p-1"
              />
            </AspectRatio>
          </div>

          <Button
            asChild
            variant="secondary"
            size="xs"
            className="xs:w-full xs:flex-none xs:px-1.5 xs:text-[0.62rem] h-8 flex-1 gap-1 border-white/70 bg-white/55 px-2 text-[0.65rem] font-bold shadow-xs"
          >
            <Link href="/dashboard/reminders">
              مشاهده همه داروها
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                className="size-3.5"
                strokeWidth={2.5}
              />
            </Link>
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
