import Image from "next/image";
import { ArticleCategoryPresentation } from "../../constants";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/shared/lib/utils";

export default function ArticleCover({
  imageUrl,
  category,
}: {
  imageUrl: string | null;
  category: ArticleCategoryPresentation;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative -mx-4 -mt-4 mb-4 flex h-36 items-center justify-center overflow-hidden bg-linear-to-br sm:-mx-5 sm:-mt-5 sm:h-40 lg:-mx-6 lg:-mt-6 lg:mb-5 lg:h-48",
        category.placeholderClassName,
      )}
    >
      <span className="absolute -top-12 -right-10 size-40 rounded-full bg-white/35 blur-2xl" />
      <span className="absolute -bottom-16 -left-12 size-48 rounded-full bg-white/25 blur-3xl" />

      {imageUrl ? (
        <Image
          src={imageUrl}
          alt=""
          width={1024}
          height={1024}
          unoptimized
          priority
          className="relative h-28 w-auto object-contain drop-shadow-[0_10px_22px_rgb(37_99_235/0.2)] sm:h-32 lg:h-40"
        />
      ) : (
        <HugeiconsIcon
          icon={category.icon}
          className="relative size-16 opacity-70"
          strokeWidth={1.2}
        />
      )}
    </div>
  );
}