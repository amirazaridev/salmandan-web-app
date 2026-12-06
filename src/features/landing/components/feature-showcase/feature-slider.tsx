"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/shared/components/ui/carousel";
import { FEATURES } from "../../constants";
import { CarouselDots } from "./carousel-dots";
import { FeatureCard } from "./feature-card";
import { useCarouselSelectedIndex } from "./use-carousel-selected-index";

const CAROUSEL_OPTIONS = {
  loop: true,
  direction: "rtl",
  watchDrag: true,
  align: "start",
} as const;

const DOT_LABELS = FEATURES.map(
  (feature, index) => `نمایش اسلاید ${index + 1}: ${feature.title}`,
);

export function FeatureSlider() {
  const { setApi, selectedIndex, scrollTo } = useCarouselSelectedIndex();

  return (
    <>
      <Carousel
        setApi={setApi}
        dir="rtl"
        opts={CAROUSEL_OPTIONS}
        tabIndex={0}
        aria-label="قابلیت‌های سامانه خودمراقبتی"
        className="rounded-card focus-visible:ring-primary-500 w-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <CarouselContent className="ml-0! cursor-grab touch-pan-y select-none active:cursor-grabbing">
          {FEATURES.map((feature) => (
            <CarouselItem key={feature.title} className="p-0!">
              <FeatureCard feature={feature} variant="slide" />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <CarouselDots
        labels={DOT_LABELS}
        selectedIndex={selectedIndex}
        onSelect={scrollTo}
        className="mt-1"
      />

      <span className="sr-only" aria-live="polite">
        اسلاید {selectedIndex + 1} از {FEATURES.length}:{" "}
        {FEATURES[selectedIndex]?.title}
      </span>
    </>
  );
}
