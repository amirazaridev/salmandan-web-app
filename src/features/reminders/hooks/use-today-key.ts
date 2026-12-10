"use client";

import { useEffect, useState } from "react";

import { dayKeyInTehran } from "@/shared/lib/date";

const DAY_ROLLOVER_CHECK_MS = 60_000;

export function useTodayKey(initialTodayKey: string): string {
  const [todayKey, setTodayKey] = useState(initialTodayKey);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextKey = dayKeyInTehran();
      setTodayKey((current) => (current === nextKey ? current : nextKey));
    }, DAY_ROLLOVER_CHECK_MS);

    return () => window.clearInterval(timer);
  }, []);

  return todayKey;
}
