import Logo from "@/shared/components/ui/logo";
import { DesktopAuthActions } from "./landing-auth-actions";
import { LandingHeroImage } from "./landing-hero-image";

export function LandingHero() {
  return (
    <div className="relative flex flex-1 flex-col md:grid md:grid-cols-2 md:items-center md:gap-10 md:py-10 lg:gap-16 lg:py-12">
      <div className="xs:pt-10 relative z-10 pt-5 md:pt-0">
        <Logo variants="landing" />
        <DesktopAuthActions className="mt-8 hidden md:flex" />
      </div>

      <LandingHeroImage />
    </div>
  );
}
