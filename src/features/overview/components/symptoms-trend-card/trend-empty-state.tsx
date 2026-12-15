import Link from "next/link";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export function TrendEmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <p className="text-foreground-strong text-sm font-bold">
        هنوز علائمی برای نمایش وجود ندارد
      </p>
      <p className="text-subtle-foreground max-w-sm text-xs leading-relaxed">
        با ثبت علائم امروز، نمودار برای شما نمایش داده میشود و میتوانید تغییرات
        حال خود را در روزهای آینده ببینید.
      </p>
      <Button
        asChild
        variant="secondary"
        size="sm"
        className="mt-1 h-9 text-xs"
      >
        <Link href={ROUTES.symptoms}>ثبت علائم امروز</Link>
      </Button>
    </div>
  );
}
