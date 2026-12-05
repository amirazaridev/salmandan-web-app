import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { updateProgressAction } from "@/features/education/actions/update-progress";

const MAX_AUTO_PROGRESS = 99;
const COMPLETE_PROGRESS = 100;
const AUTO_SAVE_DEBOUNCE_MS = 800;

/**
 * با توجه به ارتفاع و موقعیت فعلی عنصر محتوا نسبت به viewport،
 * درصد تقریبی مطالعه‌شده را محاسبه می‌کند. این تابع خالص (pure) است
 * و وابستگی‌اش به DOM فقط از طریق پارامترهای ورودی‌ست، تا به‌راحتی
 * قابل تست باشد.
 */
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

type SaveResult = { ok: true } | { ok: false; unauthorized?: boolean };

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

  const completed = progress === COMPLETE_PROGRESS;

  const handleUnauthorized = useCallback(() => {
    router.replace("/login");
  }, [router]);

  const saveProgress = useCallback(
    async (value: number, { silent = false }: { silent?: boolean } = {}) => {
      setIsSaving(true);
      try {
        const result = (await updateProgressAction(
          slug,
          value,
        )) as SaveResult;

        if (!result.ok) {
          if (result.unauthorized) {
            handleUnauthorized();
            return;
          }
          throw new Error("save failed");
        }

        router.refresh();
      } catch {
        if (!silent) {
          toast.error("ذخیره پیشرفت با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
        }
      } finally {
        setIsSaving(false);
      }
    },
    [slug, router, handleUnauthorized],
  );

  const clearPendingSave = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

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
          // اتوسیو در پس‌زمینه انجام می‌شود؛ اگر شکست بخورد با toast
          // مزاحم کاربر در حین مطالعه نمی‌شویم.
          void saveProgress(next, { silent: true });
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
  }, [saveProgress, clearPendingSave]);

  const markAsCompleted = useCallback(async () => {
    clearPendingSave();
    setIsSaving(true);

    try {
      const result = (await updateProgressAction(
        slug,
        COMPLETE_PROGRESS,
      )) as SaveResult;

      if (!result.ok) {
        if (result.unauthorized) {
          handleUnauthorized();
          return;
        }
        throw new Error("save failed");
      }

      progressRef.current = COMPLETE_PROGRESS;
      setProgress(COMPLETE_PROGRESS);
      toast.success("مقاله به عنوان خوانده شده ثبت شد.");
      router.refresh();
    } catch {
      toast.error("ثبت مقاله با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsSaving(false);
    }
  }, [slug, router, handleUnauthorized, clearPendingSave]);

  return {
    progress,
    isSaving,
    completed,
    articleBodyRef,
    markAsCompleted,
  };
}