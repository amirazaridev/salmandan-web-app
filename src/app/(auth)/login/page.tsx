import Image from "next/image";

import LoginForm from "@/components/auth/login-form";
import {
  HeartbeatIllustration,
  ShieldIllustration,
} from "@/components/auth/login-illustrations";
import Logo from "@/components/ui/logo";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-10 md:py-2">
      {/* soft blue watercolor background with waves */}
      <Image
        src="/images/footer-back.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover absolute bottom-0"
      />

      {/* heartbeat heart, bottom left */}
      <HeartbeatIllustration className="pointer-events-none absolute bottom-6 left-5 z-0 w-20 opacity-90 sm:left-8 sm:w-28" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        {/* Brand header */}
        <header className="flex flex-col items-center text-center mb-10 relative">
          <Logo />
          
            <Image
              width={200}
              height={100}
              className="object-cover w-50 z-10 -mb-20"
              alt="shield elderly"
              src="/images/shield-elderly.png"
            />
        </header>

        <LoginForm />
      </div>
    </main>
  );
}
