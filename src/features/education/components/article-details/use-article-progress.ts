import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { updateProgressAction } from "@/features/education/actions/update-progress";
import { EDUCATION_MESSAGES } from "@/shared/constants/messages";
import { ROUTES } from "@/shared/constants/routes";

const MAX_AUTO_PROGRESS = 99;
const COMPLETE_PROGRESS = 100;
const AUTO_SAVE_DEBOUNCE_MS = 800;

export function calculateReadProgress({
  contentHeight,
  contentTopOffset,
  viewportHeight,
  currentProgress,
}: {
  contentHeight: number;
  contentTopOffset: number;
  viewportHeight: number;
  currentProgress: number;
}): number {
  if (contentHeight === 0) return currentProgress;

  const readPixels = Math.min(
    contentHeight,
    Math.max(0, viewportHeight - contentTopOffset),
  );
  const estimate = Math.round((readPixels / contentHeight) * 100);

  return Math.min(MAX_AUTO_PROGRESS, Math.max(currentProgress, estimate));
}

export function useArticleProgress({
  slug,
  initialProgress,
}: {
  slug: string;
  initialProgress: number;
}) {
  const router = useRouter();

  const [progress, setProgress] = useState(initialProgress);
  const [isSaving, setIsSaving] = useState(false);

  const articleBodyRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef(initialProgress);

  const displayedProgress = Math.max(progress, initialProgress);
  const completed = displayedProgress === COMPLETE_PROGRESS;

  useEffect(() => {
    if (initialProgress > progressRef.current) {
      progressRef.current = initialProgress;
    }
  }, [initialProgress]);

  const clearPendingSave = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const persistProgress = useCallback(
    async (
      value: number,
      { silent }: { silent: boolean },
    ): Promise<boolean> => {
      setIsSaving(true);

      try {
        const result = await updateProgressAction(slug, value);

        if (!result.ok) {
          if (result.unauthorized) {
            router.replace(ROUTES.login);
            return false;
          }

          if (!silent) toast.error(result.message);
          return false;
        }

        router.refresh();
        return true;
      } catch {
        if (!silent) toast.error(EDUCATION_MESSAGES.saveFailed);
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [slug, router],
  );

  useEffect(() => {
    const onScroll = () => {
      const element = articleBodyRef.current;
      if (!element || progressRef.current >= MAX_AUTO_PROGRESS) return;

      const rect = element.getBoundingClientRect();
      const next = calculateReadProgress({
        contentHeight: element.offsetHeight,
        contentTopOffset: rect.top,
        viewportHeight: window.innerHeight,
        currentProgress: progressRef.current,
      });

      if (next > progressRef.current) {
        progressRef.current = next;
        setProgress(next);

        clearPendingSave();
        timerRef.current = setTimeout(() => {
          void persistProgress(next, { silent: true });
        }, AUTO_SAVE_DEBOUNCE_MS);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearPendingSave();
    };
  }, [persistProgress, clearPendingSave]);

  const markAsCompleted = useCallback(async () => {
    clearPendingSave();

    const saved = await persistProgress(COMPLETE_PROGRESS, { silent: false });
    if (!saved) return;

    progressRef.current = COMPLETE_PROGRESS;
    setProgress(COMPLETE_PROGRESS);
    toast.success("مقاله به عنوان خوانده شده ثبت شد.");
  }, [clearPendingSave, persistProgress]);

  return {
    progress: displayedProgress,
    isSaving,
    completed,
    articleBodyRef,
    markAsCompleted,
  };
}
