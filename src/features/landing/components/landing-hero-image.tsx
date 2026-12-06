import Image from "next/image";

/**
 * موبایل: تصویر تمام‌عرض پشت محتوا.
 * دسکتاپ: کارت تصویر داخل ستون دوم.
 *
 * توجه: `-right-6 -left-6` باید با padding افقی والد (`px-6` در LandingView)
 * هماهنگ بماند تا تصویر در موبایل edge-to-edge شود.
 */
export function LandingHeroImage() {
  return (
    <div className="absolute inset-y-0 -right-6 -left-6 z-0 md:relative md:inset-auto md:z-auto">
      <div className="relative h-full w-full md:aspect-4/5 md:h-auto md:max-h-[min(26rem,46vh)] md:overflow-hidden md:rounded-4xl md:border md:border-white/60 md:shadow-lg lg:max-h-[min(30rem,46vh)]">
        <Image
          src="/images/landing-hero.png"
          alt="زوج سالمند در کنار یکدیگر"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 767px) 100vw, 34rem"
          className="mt-22 mask-[linear-gradient(to_bottom,transparent,black_22%,black_90%,transparent)] object-cover object-[center_20%] md:mt-0 md:mask-none md:object-[center_40%]"
        />
      </div>
    </div>
  );
}
