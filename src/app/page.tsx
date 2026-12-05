import Image from "next/image";
import Link from "next/link";

import { FeatureCarousel } from "@/features/landing/components/feature-carousel";
import { Button } from "@/shared/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Logo from "@/shared/components/ui/logo";
import Container from "@/shared/components/ui/container";
import { redirectIfAuthenticated } from "@/server/auth/session";

export default async function LandingPage() {
  await redirectIfAuthenticated();

  return (
    <Container className="relative flex min-h-dvh w-full flex-col overflow-hidden">
      {/* Decorative glow — mobile */}
      <div className="absolute -top-35 -left-38 z-9 size-80 rounded-full border bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(239,246,255,0.78)_25%,rgba(191,219,254,0.58)_60%,rgba(96,165,250,0.48)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),inset_0_-12px_30px_rgba(37,99,235,0.12),0_12px_40px_rgba(37,99,235,0.12)] backdrop-blur-xs backdrop-saturate-150 md:hidden" />
      <div className="absolute -top-35 -left-38 z-10 size-70 rounded-full border bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.88)_0%,rgba(239,246,255,0.68)_30%,rgba(191,219,254,0.48)_65%,rgba(96,165,250,0.35)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.95),inset_0_-8px_24px_rgba(37,99,235,0.10),0_4px_24px_rgba(96,165,250,0.10)] backdrop-blur-xs backdrop-saturate-200 md:hidden" />

      {/* Decorative glow — desktop */}
      <div className="absolute -top-52 -left-44 z-0 hidden size-128 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.9)_0%,rgba(239,246,255,0.7)_30%,rgba(191,219,254,0.5)_65%,rgba(96,165,250,0.35)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),0_20px_60px_rgba(37,99,235,0.10)] backdrop-blur-xs backdrop-saturate-150 md:block" />
      <div className="absolute -right-44 -bottom-56 z-0 hidden size-112 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.85)_0%,rgba(239,246,255,0.6)_35%,rgba(191,219,254,0.42)_70%,rgba(96,165,250,0.3)_100%)] shadow-[inset_0_1px_3px_rgba(255,255,255,0.85),0_20px_60px_rgba(37,99,235,0.10)] backdrop-blur-xs backdrop-saturate-150 md:block" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 md:px-10 md:pb-10">
        <div className="relative flex flex-1 flex-col md:grid md:grid-cols-2 md:items-center md:gap-10 md:py-10 lg:gap-16 lg:py-12">
          <div className="xs:pt-10 relative z-10 pt-5 md:pt-0">
            <Logo variants="landing" />

            {/* Hero Desktop */}
            <div className="mt-8 hidden items-center gap-3 md:flex lg:gap-4">
              <Button asChild variant="primary" size="xl" className="px-8">
                <Link href="/signup">
                  شروع کنید
                  <HugeiconsIcon
                    className="size-5.5"
                    icon={ArrowLeft01Icon}
                    strokeWidth={2.5}
                  />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="xl" className="px-8">
                <Link href="/login">ورود</Link>
              </Button>
            </div>
          </div>

          {/* Hero image */}
          <div className="absolute inset-y-0 -right-6 -left-6 z-0 md:relative md:inset-auto md:z-auto">
            <div className="relative h-full w-full md:aspect-4/5 md:h-auto md:max-h-[min(26rem,46vh)] md:overflow-hidden md:rounded-4xl md:border md:border-white/60 md:shadow-lg lg:max-h-[min(30rem,46vh)]">
              <Image
                src="/images/landing-hero.png"
                alt="زوج سالمند در کنار یکدیگر"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 767px) 100vw, 34rem"
                className="mt-22 mask-[linear-gradient(to_bottom,transparent,black_22%,black_90%,transparent)] object-cover object-[center_20%] md:mt-0 md:mask-none md:object-[center_40%]"
              />
            </div>
          </div>
        </div>

        <FeatureCarousel />

        {/* Hero Mobile */}
        <div className="mb- relative z-30 flex flex-col items-center gap-3 md:hidden">
          <Button asChild variant="primary" size="full">
            <Link href="/signup">
              شروع کنید
              <HugeiconsIcon
                className="size-5.5"
                icon={ArrowLeft01Icon}
                strokeWidth={2.5}
              />
            </Link>
          </Button>
          <p className="text-subtle-foreground text-sm">
            قبلاً ثبت‌نام کرده‌اید؟{" "}
            <Link
              href="/login"
              className="text-primary-600 font-bold hover:underline"
            >
              ورود
            </Link>
          </p>
        </div>
      </div>
    </Container>
  );
}
