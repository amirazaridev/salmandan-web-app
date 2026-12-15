import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

import { AspectRatio } from "@/shared/components/ui/aspect-ratio";
import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

/** تصویر قرص و دکمه‌ی «مشاهده»؛ در موبایل کنار هم، در عرض‌های بزرگ‌تر زیر هم. */
export function MedicationCardAside() {
  return (
    <div className="max-xs:flex-row-reverse xs:w-22 xs:shrink-0 xs:flex-col xs:items-stretch flex items-center gap-3 sm:w-28 lg:w-32">
      <div className="xs:w-full w-16 shrink-0">
        <AspectRatio
          ratio={1}
          className="from-primary-50/20 to-primary-100/30 relative w-full overflow-hidden rounded-2xl bg-linear-to-b"
        >
          <Image
            src="/images/medication-pill.png"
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
        className="xs:w-full xs:flex-none h-8 flex-1 gap-1 border-white/70 bg-white/55 px-2 text-xs font-bold shadow-xs lg:h-10 lg:text-sm"
      >
        <Link href={ROUTES.reminders}>
          مشاهده
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            className="size-3.5"
            strokeWidth={2.5}
          />
        </Link>
      </Button>
    </div>
  );
}
