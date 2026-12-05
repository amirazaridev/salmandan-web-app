import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FileNotFoundIcon,
  Home01Icon,
  Notification03Icon,
  Pulse01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import Container from "@/shared/components/ui/container";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  description: "صفحهای که به دنبال آن هستید یافت نشد.",
};

const quickLinks = [
  { href: "/dashboard", label: "داشبورد من", icon: Home01Icon },
  { href: "/dashboard/symptoms", label: "حال امروز", icon: Pulse01Icon },
  {
    href: "/dashboard/reminders",
    label: "برنامه من",
    icon: Notification03Icon,
  },
];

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
            باشد. نگران نباشید، از گزینههای زیر میتوانید ادامه دهید.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              variant="secondary"
              size="xl"
              className="w-full gap-2 px-7 sm:w-auto"
            >
              <Link href="/">
                صفحه اصلی
                <HugeiconsIcon
                  icon={Home01Icon}
                  className="size-5"
                  strokeWidth={2}
                />
              </Link>
            </Button>
          </div>

          {/* Quick links */}
          <div className="border-divider mt-9 border-t pt-6">
            <p className="text-subtle-foreground mb-4 text-xs">
              یا به سرعت به یکی از این بخشها بروید
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {quickLinks.map(({ href, label, icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group border-primary-200/70 bg-primary-50/40 hover:bg-primary-100/70 rounded-pill text-primary-700 focus-visible:ring-primary-500 inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-bold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <HugeiconsIcon
                    icon={icon}
                    className="text-primary-500 size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                  />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </Container>
  );
}
