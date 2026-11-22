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

export function ArticleDetail({ article }: { article: EducationArticle }) {
  const router = useRouter();
  const category = articleCategories[article.category];
  const imageUrl = imageProxyUrl(article.coverImage);

  const [progress, setProgress] = useState(article.progress);
  const progressRef = useRef(article.progress);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const contentRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const completed = progress === 100;

  const persist = useCallback(
    async (value: number) => {
      setSaving(true);
      setNotice(null);
      try {
        const response = await fetch(
          `/api/articles/${encodeURIComponent(article.slug)}/progress`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ progress: value }),
          },
        );
        if (response.status === 401) {
          router.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("save failed");
        router.refresh();
      } catch {
        setNotice("ذخیره پیشرفت با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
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
      const visible = Math.min(
        height,
        Math.max(0, window.innerHeight - Math.max(0, rect.top)),
      );
      const estimate = Math.round((visible / height) * 100);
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
      const response = await fetch(
        `/api/articles/${encodeURIComponent(article.slug)}/progress`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ progress: 100 }),
        },
      );
      if (response.status === 401) {
        router.replace("/login");
        return;
      }
      if (!response.ok) throw new Error("save failed");

      progressRef.current = 100;
      setProgress(100);
      setNotice("مقاله به عنوان خوانده شده ثبت شد.");
      router.refresh();
    } catch {
      setNotice("ثبت مقاله با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flex flex-col gap-4 px-4 pt-4 pb-4 sm:gap-5 md:px-6 md:pt-6 lg:mx-auto lg:max-w-4xl lg:gap-6 lg:px-8 lg:pt-8">
      <Link
        href="/dashboard/education"
        className="text-primary-700 focus-visible:ring-primary-400/70 hover:text-primary-900 inline-flex w-fit items-center gap-1.5 rounded-full py-1 text-xs font-bold transition-colors outline-none focus-visible:ring-2"
      >
        <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" strokeWidth={2.2} />
        بازگشت به آموزش‌ها
      </Link>

      <GlassCard glass="card" className="xs:p-5 p-4 lg:p-6">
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

        <h1 className="text-foreground-strong mt-2 text-lg leading-snug font-bold xs:text-xl lg:text-3xl">
          {article.title}
        </h1>

        <p className="text-subtle-foreground mt-2 text-sm leading-relaxed lg:text-base">
          {article.excerpt}
        </p>

        <div className="mt-3 flex items-center gap-2">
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
          <span className="text-primary-700/80 shrink-0 text-xs font-bold">
            {progress}٪ مطالعه شده
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="success"
            size="sm"
            onClick={handleComplete}
            disabled={completed || saving}
          >
            <HugeiconsIcon icon={Tick02Icon} className="size-4" strokeWidth={2.6} />
            {completed ? "مقاله خوانده شد" : "مقاله را خواندهام"}
          </Button>
          {saving && (
            <span className="text-subtle-foreground text-xs">در حال ذخیره...</span>
          )}
        </div>

        {notice && (
          <p
            role="status"
            className="text-success mt-2 text-xs font-bold"
          >
            {notice}
          </p>
        )}
      </GlassCard>

      <div
        aria-hidden="true"
        className={cn(
          "rounded-card relative flex h-36 items-center justify-center overflow-hidden bg-linear-to-br sm:h-40 lg:h-56",
          category.placeholderClassName,
        )}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        ) : (
          <HugeiconsIcon
            icon={category.icon}
            className="size-16 opacity-70"
            strokeWidth={1.2}
          />
        )}
        <span className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
      </div>

      <article ref={contentRef} className="flex flex-col gap-3">
        <h2 className="sr-only">متن مقاله</h2>
        {article.content.map((paragraph, index) => (
          <p
            key={index}
            className="text-primary-900/80 text-sm leading-7 lg:text-base"
          >
            {paragraph}
          </p>
        ))}
      </article>

      <GlassCard glass="soft" className="p-4 lg:p-5">
        <h2 className="text-foreground-strong flex items-center gap-1.5 text-sm font-bold">
          <HugeiconsIcon icon={Tick02Icon} className="text-success size-4.5" strokeWidth={2.2} />
          نکات کلیدی
        </h2>

        <ul className="mt-2.5 flex flex-col gap-2">
          {article.keyPoints.map((point) => (
            <li
              key={point}
              className="text-primary-900/80 flex items-start gap-2 text-sm leading-relaxed"
            >
              <span className="bg-success-soft text-success mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full">
                <HugeiconsIcon icon={Tick02Icon} className="size-2.5" strokeWidth={3} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </main>
  );
}
