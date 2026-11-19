import Image from "next/image";
import Link from "next/link";

type Props = { variants?: "default" | "landing" };

const URL_LOGO = "/images/logo.png";

export default function Logo({ variants = "default" }: Props) {
  if (variants === "landing")
    return (
      <>
        <Image
          src={URL_LOGO}
          alt="logo"
          width={130}
          height={110}
          priority
          className="h-auto w-28 object-contain drop-shadow-sm"
        />
        <h1 className="text-foreground-strong mt-2 text-2xl leading-relaxed font-bold">
          سامانه خودمراقبتی
          <br />
          <span className="text-primary-600">بیمار سالمند مبتلا به سرطان</span>
        </h1>
        <div className="rounded-pill bg-primary-600 mt-2 h-1 w-10" />
        <p className="text-subtle-foreground mt-3 max-w-64 text-sm leading-relaxed">
          همراهی هوشمند برای مدیریت بهتر سلامت و افزایش کیفیت زندگی
        </p>
      </>
    );
  return (
    <Link href="/" className="flex items-center gap-x-2">
      <Image
        src={URL_LOGO}
        alt="logo"
        width={130}
        height={120}
        priority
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
