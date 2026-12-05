import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/shared/components/ui/badge";
import { cn } from "@/shared/lib/utils";
import type { ArticleCategoryPresentation } from "@/features/education/constants";

export default function ArticleMeta({
  category,
  readMinutes,
  completed,
}: {
  category: ArticleCategoryPresentation;
  readMinutes: number;
  completed: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge
        className={cn(
          "h-6 gap-1 px-2 text-xs font-bold",
          category.badgeClassName,
        )}
      >
        <HugeiconsIcon
          icon={category.icon}
          className="size-3"
          strokeWidth={2.2}
        />
        {category.label}
      </Badge>

      <span className="text-subtle-foreground flex items-center gap-1 text-xs">
        <HugeiconsIcon
          icon={Clock01Icon}
          className="size-3.5"
          strokeWidth={1.8}
        />
        {readMinutes} دقیقه مطالعه
      </span>

      {completed ? (
        <span className="bg-success flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-white">
          <HugeiconsIcon icon={Tick02Icon} className="size-3" strokeWidth={3} />
          خوانده شد
        </span>
      ) : null}
    </div>
  );
}
