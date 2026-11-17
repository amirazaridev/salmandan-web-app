import type { Metadata } from "next";
import { fonts } from "@/constants/fonts";
import "./globals.css";
import { cn } from "cn";


export const metadata: Metadata = {
  title: "سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
  description:
    "سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان؛ همراهی هوشمند برای مدیریت علائم، پیگیری درمان و ارتقای کیفیت زندگی سالمندان در منزل.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      dir="rtl"
      lang="fa"
      className={cn("h-full", "antialiased", fonts.variable, "font-sans")}
    >
      <body suppressHydrationWarning className="bg-primary-100/80">
        {children}
      </body>
    </html>
  );
}
