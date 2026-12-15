import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FileNotFoundIcon,
  Home01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import Container from "@/shared/components/ui/container";
import { ROUTES } from "@/shared/constants/routes";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  description: "صفحهای که به دنبال آن هستید یافت نشد.",
};

export default function NotFound() {
  return (
    <Container className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-4 py-16">
      {/* Decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-96 rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.85)_0%,rgba(191,219,254,0)_70%)] blur-2xl md:size-128"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-40 size-96 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.7)_0%,rgba(147,197,253,0)_70%)] blur-2xl md:size-128"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.12)_1px,transparent_1px)] bg-size-[26px_26px] opacity-30"
      />

      <main className="relative z-10 w-full max-w-xl">
        <div className="to-primary-50/60 relative rounded-4xl border border-white/70 bg-linear-to-b from-white/90 via-white/70 px-5 py-10 text-center shadow-lg backdrop-blur-2xl backdrop-saturate-150 sm:px-10 md:py-14">
          {/* Badge */}
          <div className="rounded-pill border-primary-200/70 bg-primary-50/70 text-primary-700 mb-7 inline-flex items-center gap-2 border px-4 py-1.5 text-xs font-bold shadow-xs">
            <HugeiconsIcon icon={SparklesIcon} className="size-4" />
            مسیری پیدا نشد
          </div>

          {/* Illustration */}
          <div className="relative mx-auto mb-6 flex h-36 items-center justify-center">
            <div
              aria-hidden="true"
              className="bg-primary-200/50 absolute inset-x-6 bottom-2 h-20 rounded-full blur-2xl"
            />
            <span className="text-primary-100 absolute inset-0 flex items-center justify-center text-[8.5rem] leading-none font-extrabold tracking-tighter select-none md:text-[10rem]">
              404
            </span>
            <div className="to-primary-50 text-primary-500 ring-primary-100/70 relative flex size-22 items-center justify-center rounded-3xl border border-white/80 bg-linear-to-b from-white shadow-md ring-1">
              <HugeiconsIcon
                icon={FileNotFoundIcon}
                className="size-11 md:size-12"
                strokeWidth={1.8}
              />
            </div>
          </div>

          <h1 className="text-foreground-strong text-2xl leading-snug font-bold md:text-3xl">
            صفحهای که دنبالش هستید، اینجا نیست
          </h1>
          <p className="text-subtle-foreground mx-auto mt-4 max-w-sm text-sm leading-relaxed md:text-base">
            ممکن است آدرس را اشتباه وارد کرده باشید یا این صفحه جابه جا شده
            باشد. نگران نباشید، میتوانید به صفحه اصلی بازگردید.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              variant="secondary"
              size="xl"
              className="w-full gap-2 px-7 sm:w-auto"
            >
              <Link href={ROUTES.root}>
                صفحه اصلی
                <HugeiconsIcon
                  icon={Home01Icon}
                  className="size-5"
                  strokeWidth={2}
                />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </Container>
  );
}
