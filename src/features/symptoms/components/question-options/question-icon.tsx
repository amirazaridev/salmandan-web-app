import { HugeiconsIcon } from "@hugeicons/react";
import {
  BedIcon,
  CheckmarkCircle01Icon,
  Dish01Icon,
  DropletIcon,
  GlassWaterIcon,
  InformationCircleIcon,
  PlateIcon,
  Restaurant01Icon,
} from "@hugeicons/core-free-icons";

import type { IconComponent } from "@/shared/constants/icons";
import type { QuestionIcon } from "@/features/symptoms/domain/questions";

const ICONS = {
  bed: BedIcon,
  plate: PlateIcon,
  dish: Dish01Icon,
  restaurant: Restaurant01Icon,
  check: CheckmarkCircle01Icon,
  info: InformationCircleIcon,
  droplet: DropletIcon,
  water: GlassWaterIcon,
} satisfies Record<QuestionIcon, IconComponent>;

export function QuestionIconGlyph({
  name,
  className,
}: {
  name: QuestionIcon;
  className?: string;
}) {
  return (
    <HugeiconsIcon icon={ICONS[name]} className={className} strokeWidth={1.7} />
  );
}
