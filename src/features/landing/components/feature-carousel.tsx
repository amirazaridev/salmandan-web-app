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
        "rounded-card to-primary-50/30 relative flex min-h-37.5 items-center gap-4 overflow-hidden border border-white/40 bg-linear-to-b from-white/55 via-white/40 px-5 py-5 backdrop-blur-2xl backdrop-saturate-160 will-change-transform backface-hidden",
        "transition duration-300 ease-standard",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <h2 className="text-foreground-strong text-lg leading-snug font-bold md:text-xl">
          {feature.title}
        </h2>
        <p className="text-foreground-strong/70 mt-2 max-w-50 text-xs leading-relaxed md:max-w-none md:text-sm">
          {feature.description}
        </p>
      </div>

      <div className="text-primary-500 bg-primary-50/30 relative flex shrink-0 items-center justify-center rounded-2xl p-2 shadow-xs md:rounded-3xl md:p-3">
        <HugeiconsIcon icon={feature.icon} className="size-20 md:size-14" />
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
    <div dir="rtl" className="relative z-20 -mt-2 pb-5 lg:mt-0 lg:pb-0">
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
          className="w-full overflow-hidden"
        >
          <CarouselContent className="ml-0! cursor-grab select-none active:cursor-grabbing">
            {features.map((feature) => (
              <CarouselItem key={feature.title} className="px-1 pl-0!">
                <FeatureCard
                  feature={feature}
                  className="md:mx-auto md:max-w-2xl"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-6 flex items-center justify-center gap-2">
          {features.map((feature, index) => (
            <button
              key={feature.title}
              type="button"
              aria-label={`نمایش اسلاید ${index + 1}: ${feature.title}`}
              aria-current={index === current}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "rounded-pill ease-standard h-2 transition-all duration-300",
                index === current
                  ? "bg-primary-600 w-6"
                  : "bg-primary-200 hover:bg-primary-300 w-2",
              )}
            />
          ))}
        </div>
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
