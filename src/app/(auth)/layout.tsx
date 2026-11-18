import Image from "next/image";

import { HeartbeatIllustration } from "@/features/auth/components/login-illustrations";
import Logo from "@/shared/ui/logo";
import { HugeiconsIcon } from "@hugeicons/react";
import { HeartPulseIcon } from "@hugeicons/core-free-icons";


export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 pt-5 pb-12 md:py-4">

      {/* Background */}
      <Image
        src="/images/footer-back.png"
        alt=""
        fill
        priority
        quality={100}
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-10 object-cover"
      />

      {/* Auth content */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <header className="relative mb-1 flex flex-col items-center">
          <Logo />
        </header>

        {children}
      </div>
    </div>
  );
}
