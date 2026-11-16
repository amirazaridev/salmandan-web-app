
import Image from "next/image";


export default function LandingPage() {
  return (
    <main className="relative flex h-dvh flex-col overflow-hidden bg-background">
      {/* بلوب‌های دکوراتیو بالا */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-primary-200/50 blur-3xl" />
        <div className="absolute top-16 -left-10 h-56 w-56 rounded-full bg-primary-100/60 blur-2xl" />
      </div>

      {/* ریبون آگاهی‌رسانی */}
      <div className="relative z-10 flex px-6 pt-8">
        <Image src="/images/logo.png" alt="logo" width={140} height={150} />
      </div>

      {/* هدلاین */}
      <div className="relative z-10 px-6 mt-3">
        <h1 className="text-2xl font-bold text-foreground-strong">
          سامانه خودمراقبتی
          <br />
          <span className="text-primary">بیمار سالمند مبتلا به سرطان</span>
        </h1>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary" />
        <p className="mt-4 text-base text-muted-foreground">
          همراهی هوشمند برای مدیریت بهتر سلامت و افزایش کیفیت زندگی
        </p>
      </div>

      {/* فاصله‌ی قابل انعطاف تا عکس دیده شود */}
      <div className="relative flex-1">
        <Image
          src="/images/onboarding-hero.jpg"
          alt="بیمار سالمند و همسرش"
          fill
          priority
          className="object-cover object-top"
        />
        {/* گرادیان برای خوانا ماندن کارت روی عکس */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* کارت + دات‌ها + دکمه */}
      <div className="relative z-10 px-6 pb-8">
        {/* <FeatureCarousel /> */}
      </div>

      {/* موج تزئینی پایین */}
      <svg
        aria-hidden
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full text-primary-800/80"
      >
        <path fill="currentColor" d="M0,50 C120,100 280,0 400,45 L400,100 L0,100 Z" />
      </svg>
    </main>
  );
}
