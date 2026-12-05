import Image from "next/image";

import Logo from "@/shared/components/ui/logo";
import { redirectIfAuthenticated } from "@/server/auth/session";

export default async function AuthLayout({ children }: LayoutProps<"/">) {
  await redirectIfAuthenticated();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 pt-5 pb-20 md:py-4">
      {/* Background */}
      <Image
        src="/images/auth-background.png"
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
