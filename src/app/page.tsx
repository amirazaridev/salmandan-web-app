import Image from "next/image";

import { FeatureCarousel } from "@/components/landing/feature-carousel";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import Logo from "@/components/ui/logo";
import Container from "@/components/ui/container";

export default function LandingPage() {
  return (
    <Container className="relative mx-auto flex min-h-dvh w-full flex-col overflow-hidden">
      <div
        className="
    absolute -left-38 -top-35 size-80
    z-9 rounded-full
    border
    bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(239,246,255,0.78)_25%,rgba(191,219,254,0.58)_60%,rgba(96,165,250,0.48)_100%)]
    backdrop-blur-xs backdrop-saturate-150
    shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),inset_0_-12px_30px_rgba(37,99,235,0.12),0_12px_40px_rgba(37,99,235,0.12)]
  "
      />
      <div
        className="
    absolute -left-38 -top-35 size-70
    z-10 rounded-full
    border
    bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.88)_0%,rgba(239,246,255,0.68)_30%,rgba(191,219,254,0.48)_65%,rgba(96,165,250,0.35)_100%)]
    backdrop-blur-xs backdrop-saturate-200
    shadow-[inset_0_1px_3px_rgba(255,255,255,0.95),inset_0_-8px_24px_rgba(37,99,235,0.10),0_4px_24px_rgba(96,165,250,0.10)]
  "
      />

      <div className="relative flex w-full flex-1 flex-col">
        <Image
          src="/images/hero.png"
          alt="بیمار سالمند و همسرش در کنار یکدیگر"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 48rem"
          className="object-cover object-[center_20%] mask-[linear-gradient(to_bottom,transparent,black_22%,black_90%,transparent)] mt-22 z-1"
        />
        <header className="px-6 pt-10 sm:pt-7 z-3">
          <Logo variants="landing" />
        </header>
      </div>

      <FeatureCarousel />

      <Link href="/login" className="mb-6 px-7">
        <Button
          size="lg"
          className="h-16 w-full gap-3 rounded-pill bg-linear-to-l from-primary-600 to-primary-400 text-lg font-bold text-foreground-inverse shadow-primary hover:from-primary-700 hover:to-primary-500"
        >
          شروع کنید
          <HugeiconsIcon
            className="size-5.5"
            icon={ArrowLeft01Icon}
            strokeWidth={2.5}
          />
        </Button>
      </Link>
    </Container>
  );
}
