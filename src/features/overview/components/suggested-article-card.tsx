import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, BookOpen01Icon } from "@hugeicons/core-free-icons";

import { AspectRatio } from "@/shared/components/ui/aspect-ratio";
import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { coverImageUrl } from "@/features/education/domain/cover-image";
import type { SuggestedArticle } from "@/features/overview/domain/suggested-article";
import { articleHref } from "@/shared/constants/routes";

const FALLBACK_COVER_IMAGE = "/images/article-fallback-cover.png";

type SuggestedArticleCardProps = {
  article: SuggestedArticle;
};

export function SuggestedArticleCard({ article }: SuggestedArticleCardProps) {
  const imageUrl = coverImageUrl(article.coverImage) ?? FALLBACK_COVER_IMAGE;
  const hasCustomCover = imageUrl !== FALLBACK_COVER_IMAGE;

  return (
    <GlassCard
      glass="card"
      className="xs:p-4 p-3 sm:p-5 xl:flex xl:h-full xl:items-center xl:justify-center xl:p-6"
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-start gap-2">
            <HugeiconsIcon
              icon={BookOpen01Icon}
              className="text-primary-600 size-5"
              strokeWidth={1.8}
            />
            <h2 className="text-foreground-strong xs:text-base text-sm font-bold sm:text-lg lg:text-xl">
              مقاله آموزشی پیشنهادی
            </h2>
          </div>

          <p className="text-primary-900/75 mt-2 text-xs leading-relaxed sm:text-sm lg:text-base">
            {article.title}
          </p>

          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-4 h-9 gap-1.5 border-white/70 bg-white/55 px-3 text-xs shadow-xs lg:h-10 lg:px-4 lg:text-sm"
          >
            <Link
              href={articleHref(article.slug)}
            >
              مطالعه مقاله
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                className="size-4"
                strokeWidth={2.5}
              />
            </Link>
          </Button>
        </div>

        <div className="ring-primary-100/60 xs:w-28 relative w-24 shrink-0 overflow-hidden rounded-2xl shadow-sm ring-1 sm:w-32 lg:w-40">
          <AspectRatio ratio={1} className="size-full">
            <Image
              src={imageUrl}
              alt={article.title}
              fill
              unoptimized={hasCustomCover}
              sizes="(max-width: 23.75rem) 6rem, (max-width: 40rem) 7rem, 8rem"
              className="object-cover object-center"
            />
            <span
              aria-hidden="true"
              className="from-primary-900/35 pointer-events-none absolute inset-0 bg-linear-to-t via-transparent to-transparent"
            />
          </AspectRatio>
        </div>
      </div>
    </GlassCard>
  );
}
