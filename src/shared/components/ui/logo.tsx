import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";

type Props = { variants?: "default" | "landing" | "sidebar" };

const URL_LOGO = "/images/brand-logo.png";

export default function Logo({ variants = "default" }: Props) {
  if (variants === "landing")
    return (
      <div className="xs:mb-0 mb-20 flex flex-col items-start">
        <Image
          src={URL_LOGO}
          alt="لوگوی سامانه خودمراقبتی"
          width={130}
          height={110}
          loading="eager"
          fetchPriority="high"
          className="h-auto w-28 object-contain drop-shadow-sm md:w-36"
        />
        <h1 className="text-foreground-strong mt-2 text-2xl leading-relaxed font-bold md:mt-4 md:text-3xl xl:text-4xl">
          سامانه خودمراقبتی
          <br />
          <span className="text-primary-600">بیمار سالمند مبتلا به سرطان</span>
        </h1>
        <div className="rounded-pill bg-primary-600 mt-2 h-1 w-10 md:mt-4 md:h-1.5 md:w-16" />
        <p className="text-subtle-foreground mt-3 max-w-64 text-sm leading-relaxed md:mt-5 md:max-w-lg md:text-base">
          همراهی هوشمند برای مدیریت بهتر سلامت و افزایش کیفیت زندگی
        </p>
      </div>
    );

  if (variants == "sidebar")
    return (
      <Link className="hidden items-center md:flex" href={ROUTES.home}>
        <Image
          src={URL_LOGO}
          alt="لوگوی سامانه خودمراقبتی"
          width={60}
          height={120}
          loading="eager"
          fetchPriority="high"
          className="h-auto w-15 drop-shadow-sm md:w-20"
        />
        <h1 className="text-foreground-strong text-md leading-relaxed font-bold">
          سامانه خودمراقبتی
          <br />
          <span className="text-primary-600 text-xs">
            بیمار سالمند مبتلا به سرطان
          </span>
        </h1>
      </Link>
    );
  return (
    <Link href="/" className="flex items-center gap-x-2">
      <Image
        src={URL_LOGO}
        alt="لوگوی سامانه خودمراقبتی"
        width={130}
        height={120}
        loading="eager"
        fetchPriority="high"
        className="h-auto w-25 drop-shadow-sm md:w-40"
      />
      <h1 className="text-foreground-strong text-md leading-relaxed font-bold md:text-xl">
        سامانه خودمراقبتی
        <br />
        <span className="text-primary-600">بیمار سالمند مبتلا به سرطان</span>
      </h1>
    </Link>
  );
}
