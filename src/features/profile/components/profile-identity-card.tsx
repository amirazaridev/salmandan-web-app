import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon } from "@hugeicons/core-free-icons";

import { profileUser } from "@/features/profile/data/profile-data";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";

type ProfileIdentityCardProps = {
  name: string;
  age: string;
  gender: string;
  editing: boolean;
  onEdit: () => void;
};


export function ProfileIdentityCard({
  name,
  age,
  gender,
  editing,
  onEdit,
}: ProfileIdentityCardProps) {
  return (
    <GlassCard glass="card" className="p-4 sm:p-5 lg:p-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <Avatar className="size-16 shrink-0 border-2 border-white/80 shadow-md after:hidden sm:size-18 lg:size-20">
          <AvatarFallback className="from-primary-400 to-primary-700 bg-linear-to-br text-2xl font-bold text-white">
            {profileUser.fallback}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <h1 className="text-primary-700/70 text-xs font-semibold sm:text-sm">
            پروفایل من
          </h1>
          <p className="text-foreground-strong mt-0.5 truncate text-xl font-bold sm:text-2xl lg:text-3xl">
            {name}
          </p>
          <p className="text-primary-700/80 mt-1.5 flex flex-wrap items-center gap-x-2 text-xs font-semibold sm:text-sm">
            <span>{age}</span>
            <span
              aria-hidden="true"
              className="bg-primary-400 size-1 shrink-0 rounded-full"
            />
            <span>{gender}</span>
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onEdit}
          disabled={editing}
          aria-label="ویرایش اطلاعات"
          className="shrink-0"
        >
          <HugeiconsIcon icon={Edit02Icon} className="size-4" strokeWidth={2} />
          <span className="xs:inline hidden">ویرایش</span>
        </Button>
      </div>
    </GlassCard>
  );
}
