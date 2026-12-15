"use client";

import { useEffect, useRef } from "react";

import { dayKeyInTehran } from "@/shared/lib/date";

const DAY_ROLLOVER_CHECK_MS = 60_000;

export function useDayRollover(onRollover: (dayKey: string) => void): void {
  const lastDayKey = useRef<string | null>(null);

  useEffect(() => {
    lastDayKey.current ??= dayKeyInTehran();

    const check = () => {
      const current = dayKeyInTehran();
      if (current === lastDayKey.current) return;

      lastDayKey.current = current;
      onRollover(current);
    };

    const timer = window.setInterval(check, DAY_ROLLOVER_CHECK_MS);
    document.addEventListener("visibilitychange", check);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [onRollover]);
}
