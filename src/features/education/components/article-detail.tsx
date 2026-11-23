"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Clock01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { GlassCard } from "@/shared/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import {
  articleCategories,
  type EducationArticle,
} from "@/features/education/data/education-data";
import { imageProxyUrl } from "@/features/education/lib/api";
import { updateProgressAction } from "@/features/education/actions/update-progress";

type Notice = { message: string; kind: "success" | "error" };

export function ArticleDetail({ article }: { article: EducationArticle }) {
  const router = useRouter();
  const category = articleCategories[article.category];
  const imageUrl = imageProxyUrl(article.coverImage);

  const [progress, setProgress] = useState(article.progress);
  const progressRef = useRef(article.progress);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const contentRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const completed = progress === 100;

  const persist = useCallback(
    async (value: number) => {
      setSaving(true);
      setNotice(null);
      try {
        const result = await updateProgressAction(article.slug, value);
        if (result.unauthorized) {
          router.replace("/login");
          return;
        }
        if (!result.ok) throw new Error("save failed");
        router.refresh();
      } catch {
        setNotice({
          message: "ذخیره پیشرفت با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
          kind: "error",
        });
      } finally {
        setSaving(false);
      }
    },
    [article.slug, router],
  );

  useEffect(() => {
    const onScroll = () => {
      const element = contentRef.current;
      if (!element || progressRef.current >= 99) return;

      const height = element.offsetHeight;
      if (height === 0) return;

      const rect = element.getBoundingClientRect();
      const readPixels = Math.min(
        height,
        Math.max(0, window.innerHeight - rect.top),
      );
      const estimate = Math.round((readPixels / height) * 100);
      const next = Math.min(99, Math.max(progressRef.current, estimate));

      if (next > progressRef.current) {
        progressRef.current = next;
        setProgress(next);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => void persist(next), 800);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [persist]);

  async function handleComplete() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSaving(true);
    setNotice(null);

    try {
      const result = await updateProgressAction(article.slug, 100);
      if (result.unauthorized) {
        router.replace("/login");
        return;
      }
      if (!result.ok) throw new Error("save failed");

      progressRef.current = 100;
      setProgress(100);
      setNotice({ message: "مقاله به عنوان خوانده شده ثبت شد.", kind: "success" });
      router.refresh();
    } catch {
      setNotice({
        message: "ثبت مقاله با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
        kind: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flex flex-col px-4 pb-6 md:px-6 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8">
      <div className="sticky top-0 z-30 -mx-4 flex items-center gap-3 border-b border-white/60 bg-white/70 px-4 py-2.5 backdrop-blur-xl md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <span className="text-primary-700/85 flex shrink-0 items-center gap-1 text-[11px] font-bold">
          {completed ? (
            <>
              <HugeiconsIcon
                icon={Tick02Icon}
                className="size-3.5"
                strokeWidth={2.8}
              />
              خوانده شد
            </>
          ) : (
            `${progress}٪ مطالعه شده`
          )}
        </span>
        <span
          role="progressbar"
          aria-label={`میزان مطالعه ${article.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="bg-primary-100/90 h-1.5 flex-1 overflow-hidden rounded-full"
        >
          <span
            className="from-primary-400 to-primary-600 block h-full rounded-full bg-linear-to-l transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </span>
      </div>

      <Link
        href="/dashboard/education"
        className="text-primary-700 focus-visible:ring-primary-400/70 hover:text-primary-900 mt-3 inline-flex w-fit items-center gap-1.5 rounded-full py-1 text-xs font-bold transition-colors outline-none focus-visible:ring-2"
      >
        <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" strokeWidth={2.2} />
        بازگشت به آموزش‌ها
      </Link>

      <GlassCard glass="card" className="mt-3 p-4 sm:p-5 lg:p-6">
        <div
          aria-hidden="true"
          className={cn(
            "relative -mx-4 -mt-4 mb-4 flex h-36 items-center justify-center overflow-hidden bg-linear-to-br sm:-mx-5 sm:-mt-5 sm:h-40 lg:-mx-6 lg:-mt-6 lg:mb-5 lg:h-48",
            category.placeholderClassName,
          )}
        >
          <span className="absolute -top-12 -right-10 size-40 rounded-full bg-white/35 blur-2xl" />
          <span className="absolute -bottom-16 -left-12 size-48 rounded-full bg-white/25 blur-3xl" />

          {imageUrl ? (
            <Image
              src={imageUrl}
              alt=""
              width={1024}
              height={1024}
              unoptimized
              priority
              className="relative h-28 w-auto object-contain drop-shadow-[0_10px_22px_rgb(37_99_235/0.2)] sm:h-32 lg:h-40"
            />
          ) : (
            <HugeiconsIcon
              icon={category.icon}
              className="relative size-16 opacity-70"
              strokeWidth={1.2}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge
            className={cn(
              "h-6 gap-1 px-2 text-xs font-bold",
              category.badgeClassName,
            )}
          >
            <HugeiconsIcon icon={category.icon} className="size-3" strokeWidth={2.2} />
            {category.label}
          </Badge>

          <span className="text-subtle-foreground flex items-center gap-1 text-xs">
            <HugeiconsIcon icon={Clock01Icon} className="size-3.5" strokeWidth={1.8} />
            {article.readMinutes} دقیقه مطالعه
          </span>

          {completed && (
            <span className="bg-success flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-white">
              <HugeiconsIcon icon={Tick02Icon} className="size-3" strokeWidth={3} />
              خوانده شد
            </span>
          )}
        </div>

        <h1 className="text-foreground-strong mt-2.5 text-xl leading-snug font-bold sm:text-2xl lg:text-[1.75rem]">
          {article.title}
        </h1>

        <p className="text-subtle-foreground mt-2 text-sm leading-7 lg:text-[15px] lg:leading-8">
          {article.excerpt}
        </p>

        <div className="via-primary-200/70 my-5 h-px bg-linear-to-l from-transparent to-transparent" />

        <article ref={contentRef} className="flex flex-col gap-4">
          <h2 className="sr-only">متن مقاله</h2>
          {article.content.map((paragraph, index) => (
            <p
              key={index}
              className="text-primary-900/85 text-[15px] leading-8 lg:text-base lg:leading-9"
            >
              {paragraph}
            </p>
          ))}
        </article>

        <section className="border-success/15 bg-success-soft/45 mt-6 rounded-2xl border p-4">
          <h2 className="text-foreground-strong flex items-center gap-2 text-sm font-bold">
            <span className="bg-success flex size-6 items-center justify-center rounded-full text-white">
              <HugeiconsIcon icon={Tick02Icon} className="size-3.5" strokeWidth={2.8} />
            </span>
            نکات کلیدی
          </h2>

          <ul className="mt-3 flex flex-col gap-2.5">
            {article.keyPoints.map((point) => (
              <li
                key={point}
                className="text-primary-900/85 flex items-start gap-2 text-sm leading-7"
              >
                <span className="bg-success/15 text-success mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full">
                  <HugeiconsIcon icon={Tick02Icon} className="size-2.5" strokeWidth={3} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/70 pt-5 text-center">
          <p className="text-subtle-foreground text-xs">
            {completed
              ? "این مقاله را کامل خوانده‌اید."
              : "به پایان مقاله رسیدید؛ مطالعه را ثبت کنید."}
          </p>

          <Button
            type="button"
            variant="success"
            size="sm"
            onClick={handleComplete}
            disabled={completed || saving}
            className="h-10 gap-1.5 px-4"
          >
            <HugeiconsIcon icon={Tick02Icon} className="size-4" strokeWidth={2.6} />
            {completed ? "مقاله خوانده شد" : "مقاله را خوانده‌ام"}
          </Button>

          {saving && (
            <span className="text-subtle-foreground text-xs">در حال ذخیره...</span>
          )}

          {notice && (
            <p
              role="status"
              className={cn(
                "text-xs font-bold",
                notice.kind === "success" ? "text-success" : "text-danger",
              )}
            >
              {notice.message}
            </p>
          )}
        </div>
      </GlassCard>
    </main>
  );
}
