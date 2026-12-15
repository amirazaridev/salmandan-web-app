"use client";

import { useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowLeft01Icon,
  RefreshIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import Container from "@/shared/components/ui/container";
import { ROUTES } from "@/shared/constants/routes";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-4 py-16">
      {/* Decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 size-96 rounded-full bg-[radial-gradient(circle,rgba(254,205,211,0.7)_0%,rgba(254,205,211,0)_70%)] blur-2xl md:size-128"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-44 size-96 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.7)_0%,rgba(147,197,253,0)_70%)] blur-2xl md:size-128"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.12)_1px,transparent_1px)] bg-size-[26px_26px] opacity-30"
      />

      <main className="relative z-10 w-full max-w-xl">
        <div className="to-primary-50/60 relative rounded-4xl border border-white/70 bg-linear-to-b from-white/90 via-white/70 px-5 py-10 text-center shadow-lg backdrop-blur-2xl backdrop-saturate-150 sm:px-10 md:py-14">
          {/* Badge */}
          <div className="border-danger-soft bg-danger-soft/70 text-danger rounded-pill mb-7 inline-flex items-center gap-2 border px-4 py-1.5 text-xs font-bold shadow-xs">
            <HugeiconsIcon icon={Alert02Icon} className="size-4" />
            خطای غیرمنتظره
          </div>

          {/* Illustration */}
          <div className="relative mx-auto mb-7 flex h-32 items-center justify-center">
            <div
              aria-hidden="true"
              className="border-danger/20 absolute size-32 rounded-full border"
            />
            <div
              aria-hidden="true"
              className="border-danger/25 absolute size-25 rounded-full border"
            />
            <div
              aria-hidden="true"
              className="bg-danger-soft/80 absolute size-20 animate-ping rounded-full opacity-40"
            />
            <div className="to-danger-soft text-danger relative flex size-20 items-center justify-center rounded-full border border-white/80 bg-linear-to-b from-white shadow-md ring-1 ring-white/80">
              <HugeiconsIcon
                icon={Alert02Icon}
                className="size-10"
                strokeWidth={1.8}
              />
            </div>
          </div>

          <h1 className="text-foreground-strong text-2xl leading-snug font-bold md:text-3xl">
            مشکلی در بارگذاری صفحه پیش آمد
          </h1>
          <p className="text-subtle-foreground mx-auto mt-4 max-w-sm text-sm leading-relaxed md:text-base">
            گاهی یک خطای موقت باعث این مشکل میشود. لطفاً دوباره تلاش کنید؛ اگر
            مشکل ادامه داشت، کمی بعد مجدداً امتحان فرمایید.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              onClick={retry}
              variant="primary"
              size="xl"
              className="w-full gap-2 px-7 sm:w-auto"
            >
              تلاش مجدد
              <HugeiconsIcon
                icon={RefreshIcon}
                className="size-5.5"
                strokeWidth={2.5}
              />
            </Button>
            <Button
              asChild
              variant="secondary"
              size="xl"
              className="w-full gap-2 px-7 sm:w-auto"
            >
              <Link href={ROUTES.home}>
                بازگشت
                <HugeiconsIcon
                  icon={ArrowLeft01Icon}
                  className="size-5"
                  strokeWidth={2.5}
                />
              </Link>
            </Button>
          </div>

          <div className="border-divider text-subtle-foreground mt-9 flex items-center justify-center gap-2 border-t pt-6 text-xs">
            <HugeiconsIcon
              icon={Shield01Icon}
              className="text-primary-500 size-4"
            />
            اطلاعات شما محفوظ است و هیچ تغییری ایجاد نشده است.
          </div>
        </div>
      </main>
    </Container>
  );
}
