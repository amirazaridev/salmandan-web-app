"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/shared/lib/utils";

import { Button } from "@/shared/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
  type CarouselApi,
} from "@/shared/components/ui/carousel";
import { formatJalaliLong, getJalaliDateParts } from "@/shared/lib/date";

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
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) return;

    const handleSelect = () => onSelect(days[api.selectedScrollSnap()]);

    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api, days, onSelect]);

  React.useEffect(() => {
    if (!api) return;

    const index = days.indexOf(selectedDayKey);
    if (index !== -1 && index !== api.selectedScrollSnap()) {
      api.scrollTo(index);
    }
  }, [api, days, selectedDayKey]);

  const todayIndex = Math.max(0, days.indexOf(todayKey));
  const selectedIndex = days.indexOf(selectedDayKey);

  return (
    <Carousel
      dir="rtl"
      setApi={setApi}
      aria-label="انتخاب روز برنامه"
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
            {days.map((dayKey, index) => {
              const selected = dayKey === selectedDayKey;
              const isToday = dayKey === todayKey;
              const distance = Math.abs(index - selectedIndex);

              return (
                <CarouselItem
                  key={dayKey}
                  className="basis-[33.333%] p-0! sm:basis-[14.2857%]"
                >
                  <div className="flex h-24 items-center justify-center px-1.5 sm:px-1">
                    <DayCard
                      dayKey={dayKey}
                      selected={selected}
                      isToday={isToday}
                      distance={distance}
                      onSelect={() => onSelect(dayKey)}
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </div>

        <NavArrow direction="next" />
      </div>

      <span className="sr-only" aria-live="polite">
        روز انتخابی: {formatJalaliLong(selectedDayKey)}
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
      aria-label={isPrev ? "روز قبل" : "روز بعد"}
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

function getDepthClasses(distance: number) {
  if (distance <= 1) return "scale-100 opacity-100";
  if (distance === 2) return "scale-90 opacity-60";
  return "scale-75 opacity-40";
}

function DayCard({
  dayKey,
  selected,
  isToday,
  distance,
  onSelect,
}: {
  dayKey: string;
  selected: boolean;
  isToday: boolean;
  distance: number;
  onSelect: () => void;
}) {
  const { weekday, day } = React.useMemo(
    () => getJalaliDateParts(dayKey),
    [dayKey],
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${formatJalaliLong(dayKey)}${isToday ? " (امروز)" : ""}`}
      aria-current={selected ? "date" : undefined}
      className={cn(
        "sm:rounded-card flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border select-none sm:gap-1",
        "ease-standard transform-gpu transition-all duration-300",
        "focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        selected
          ? "border-primary-600/50 from-primary-500 via-primary-600 to-primary-700 shadow-primary h-full scale-100 bg-linear-to-b opacity-100"
          : cn(
              "to-primary-100/45 hover:border-primary-200/80 h-21 border-white/60 bg-linear-to-b from-white/80 via-white/55 shadow-xs hover:from-white/95",
              getDepthClasses(distance),
            ),
        isToday && !selected && "border-primary-300 ring-primary-300/60 ring-1",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "text-[10px] leading-none font-bold tracking-widest",
          selected ? "text-white/75" : "text-subtle-foreground",
        )}
      >
        …
      </span>
      <span
        className={cn(
          "text-xs leading-4 font-semibold sm:leading-none",
          selected ? "text-white" : "text-foreground-strong",
        )}
      >
        {weekday}
      </span>
      <span
        className={cn(
          "text-lg leading-5 font-bold sm:leading-none",
          selected ? "text-white" : "text-foreground-strong",
        )}
      >
        {day}
      </span>
    </button>
  );
}
