import { useCallback, useEffect, useState } from "react";

import type { CarouselApi } from "@/shared/components/ui/carousel";

export function useCarouselSelectedIndex() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const syncSelectedIndex = () => setSelectedIndex(api.selectedScrollSnap());

    syncSelectedIndex();
    api.on("select", syncSelectedIndex);
    api.on("reInit", syncSelectedIndex);

    return () => {
      api.off("select", syncSelectedIndex);
      api.off("reInit", syncSelectedIndex);
    };
  }, [api]);

  const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api]);

  return { setApi, selectedIndex, scrollTo };
}
