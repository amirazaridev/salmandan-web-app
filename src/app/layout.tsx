import type { Metadata } from "next";
import { fonts } from "@/shared/constants/fonts";
import "./globals.css";
import { cn } from "@/shared/lib/utils";
import { Toaster } from "@/shared/components/ui/sonner";

export const metadata: Metadata = {
  title: {
    default: "سامانه خودمراقبتی بیمار سالمند مبتلا به سرطان",
    template: "%s | سامانه خودمراقبتی",
  },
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
      <body suppressHydrationWarning className="">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
