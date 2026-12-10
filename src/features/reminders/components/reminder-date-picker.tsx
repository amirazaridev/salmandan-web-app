"use client";

import { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
  type CarouselApi,
} from "@/shared/components/ui/carousel";
import { REMINDER_COPY } from "@/shared/constants/messages";
import { formatJalaliLong } from "@/shared/lib/date";

import { ReminderDayCard } from "./reminder-day-card";

type ReminderDatePickerProps = {
  days: string[];
  todayKey: string;
  selectedDayKey: string;
  onSelect: (dayKey: string) => void;
};

export function ReminderDatePicker({
  days,
  todayKey,
  selectedDayKey,
  onSelect,
}: ReminderDatePickerProps) {
  const [api, setApi] = useState<CarouselApi>();

  const todayIndex = useMemo(
    () => Math.max(0, days.indexOf(todayKey)),
    [days, todayKey],
  );
  const selectedIndex = days.indexOf(selectedDayKey);

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      const dayKey = days[api.selectedScrollSnap()];
      if (!dayKey || dayKey === selectedDayKey) return;

      onSelect(dayKey);
    };

    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api, days, onSelect, selectedDayKey]);

  useEffect(() => {
    if (!api) return;

    const index = days.indexOf(selectedDayKey);
    if (index !== -1 && index !== api.selectedScrollSnap()) {
      api.scrollTo(index);
    }
  }, [api, days, selectedDayKey]);

  return (
    <Carousel
      dir="rtl"
      setApi={setApi}
      aria-label={REMINDER_COPY.datePickerLabel}
      className="w-full"
      opts={{
        align: "center",
        direction: "rtl",
        loop: false,
        containScroll: false,
        startIndex: todayIndex,
        duration: 22,
      }}
    >
      <div className="flex items-center gap-1">
        <NavArrow direction="prev" />

        <div className="min-w-0 flex-1">
          <CarouselContent className="ml-0!">
            {days.map((dayKey, index) => (
              <CarouselItem
                key={dayKey}
                className="basis-[33.333%] p-0! sm:basis-[14.2857%]"
              >
                <div className="flex h-24 items-center justify-center px-1.5 sm:px-1">
                  <ReminderDayCard
                    dayKey={dayKey}
                    selected={dayKey === selectedDayKey}
                    isToday={dayKey === todayKey}
                    distance={Math.abs(index - selectedIndex)}
                    onSelect={() => onSelect(dayKey)}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>

        <NavArrow direction="next" />
      </div>

      <span className="sr-only" aria-live="polite">
        {REMINDER_COPY.selectedDayLabel(formatJalaliLong(selectedDayKey))}
      </span>
    </Carousel>
  );
}

function NavArrow({ direction }: { direction: "prev" | "next" }) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();

  const isPrev = direction === "prev";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className="text-primary-600 hover:text-primary-700 shrink-0"
      aria-label={isPrev ? REMINDER_COPY.previousDay : REMINDER_COPY.nextDay}
      disabled={isPrev ? !canScrollPrev : !canScrollNext}
      onClick={isPrev ? scrollPrev : scrollNext}
    >
      <HugeiconsIcon
        icon={isPrev ? ArrowRight01Icon : ArrowLeft01Icon}
        strokeWidth={2}
      />
    </Button>
  );
}
