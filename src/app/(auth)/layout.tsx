import Image from "next/image";

import { HeartbeatIllustration } from "@/components/auth/login-illustrations";
import Logo from "@/components/ui/logo";
import { HugeiconsIcon } from "@hugeicons/react";
import { HeartPulseIcon } from "@hugeicons/core-free-icons";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 pt-5 pb-12 md:py-4">
      {/* soft blue watercolor background with waves */}
      <Image
        src="/images/footer-back.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute bottom-0 -z-20 object-cover"
      />

      {/* heartbeat heart, bottom left */}
      {/* <HeartbeatIllustration className="pointer-events-none absolute bottom-6 left-5 z-0 w-20 opacity-90 sm:left-8 sm:w-28" /> */}
      {/* <HugeiconsIcon
        size={44}
        // fill="#60a5fa"
        color="#60a5fa"
        icon={HeartPulseIcon}
        className="pointer-events-none absolute bottom-6 left-5 z-0 w-20 opacity-90 sm:left-8 sm:w-28"
      /> */}

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        {/* Brand header */}
        <header className="relative mb-1 flex flex-col items-center">
          <Logo />
        </header>

        {children}
      </div>
    </div>
  );
}
