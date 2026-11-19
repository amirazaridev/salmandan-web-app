"use client";

import * as React from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Book02Icon,
  ClipboardListIcon,
  PillIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/shared/lib/utils";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/shared/ui/carousel";

type Feature = {
  title: string;
  description: string;
  icon: IconSvgElement;
};

const features: Feature[] = [
  {
    title: "ثبت و پیگیری علائم",
    description: "درد، خستگی و سایر علائم خود را به سادگی ثبت کنید.",
    icon: ClipboardListIcon,
  },
  {
    title: "یادآوری مصرف دارو",
    description:
      "زمان مصرف داروها و دوز بعدی خود را همیشه به خاطر داشته باشید.",
    icon: PillIcon,
  },
  {
    title: "مطالعات مقالات",
    description: "گزارش سلامت خود را با پزشک و خانواده به اشتراک بگذارید.",
    icon: Book02Icon,
  },
];

function FeatureCard({
  feature,
  className,
}: {
  feature: Feature;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-card relative flex min-h-37.5 items-center gap-4 overflow-hidden border border-white/70 bg-linear-to-b from-white/85 via-white/70 to-primary-50/50 px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(147,197,253,0.45)] backdrop-blur-xl backdrop-saturate-150 will-change-transform backface-hidden",
        "transition duration-300 ease-standard",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <h2 className="text-foreground-strong text-lg leading-snug font-bold md:text-xl">
          {feature.title}
        </h2>
        <p className="text-foreground-strong/75 mt-2 max-w-50 text-xs leading-relaxed md:max-w-none md:text-sm">
          {feature.description}
        </p>
      </div>

      <div className="text-primary-500 bg-primary-50/50 relative flex shrink-0 items-center justify-center rounded-2xl p-2 ring-1 ring-white/70 shadow-xs md:rounded-3xl md:p-3">
        <HugeiconsIcon icon={feature.icon} className="size-12 md:size-14" />
      </div>
    </div>
  );
}

export function FeatureCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div dir="rtl" className="relative z-20 pb-2 sm:pb-10 lg:mt-0 lg:pb-0">
      {/* Mobile & tablet */}
      <div className="lg:hidden">
        <Carousel
          setApi={setApi}
          dir="rtl"
          opts={{
            loop: true,
            direction: "rtl",
            watchDrag: true,
            align: "start",
          }}
          tabIndex={0}
          aria-label="قابلیت‌های سامانه خودمراقبتی"
          className="w-full rounded-card focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <CarouselContent className="ml-0! cursor-grab touch-pan-y select-none active:cursor-grabbing">
            {features.map((feature) => (
              <CarouselItem key={feature.title} className="p-0!">
                <FeatureCard
                  feature={feature}
                  className="md:mx-auto md:max-w-2xl"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-1 flex items-center justify-center gap-1.5">
          {features.map((feature, index) => (
            <button
              key={feature.title}
              type="button"
              aria-label={`نمایش اسلاید ${index + 1}: ${feature.title}`}
              aria-current={index === current}
              onClick={() => api?.scrollTo(index)}
              className="group flex h-9 min-w-9 items-center justify-center rounded-pill focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span
                className={cn(
                  "block h-2 rounded-pill transition-all duration-300 ease-standard",
                  index === current
                    ? "bg-primary-600 w-6"
                    : "bg-primary-200 group-hover:bg-primary-300 w-2",
                )}
              />
            </button>
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          اسلاید {current + 1} از {features.length}: {features[current]?.title}
        </span>
      </div>

      {/* Desktop */}
      <div className="hidden gap-5 lg:grid lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
            className="min-h-44 flex-col-reverse items-start gap-5 px-6 py-7 shadow-card hover:-translate-y-1 hover:shadow-lg"
          />
        ))}
      </div>
    </div>
  );
}
