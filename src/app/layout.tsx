import type { Metadata } from "next";
import { fonts } from "@/constants/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
  description:
    "سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان؛ همراهی هوشمند برای مدیریت علائم، پیگیری درمان و ارتقای کیفیت زندگی سالمندان در منزل.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      className={`${fonts.className} ${fonts.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="">
        {children}
      </body>
    </html>
  );
}
