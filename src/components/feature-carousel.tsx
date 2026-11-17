"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  ClipboardListIcon,
  PillIcon,
  StethoscopeIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const features = [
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
    <div dir="rtl" className="relative z-20 -mt-2 px-6 pb-5">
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
            <CarouselItem key={feature.title} className="pl-0! px-1">
              <div
                className="
                  relative isolate flex min-h-37.5 items-center gap-4 overflow-hidden
              rounded-card px-5 py-5
              backface-hidden will-change-transform
              bg-linear-to-b from-white/55 via-white/30 to-primary-100/30
              border border-white/40
              backdrop-blur-2xl backdrop-saturate-200
              shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),inset_0_-1px_0_0_rgba(255,255,255,0.35)]"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold leading-snug text-foreground-strong">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-xs max-w-50 leading-relaxed text-subtle-foreground">
                    {feature.description}
                  </p>
                </div>

                <div className="relative flex shrink-0 items-center justify-center text-primary-500 rounded-pill p-2">
                  <HugeiconsIcon icon={feature.icon} className="size-24" />
                </div>
              </div>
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
              "h-2 rounded-pill transition-all duration-300 ease-standard",
              index === current
                ? "w-6 bg-primary-600"
                : "w-2 bg-primary-200 hover:bg-primary-300",
            )}
          />
        ))}
      </div>
    </div>
  );
}
