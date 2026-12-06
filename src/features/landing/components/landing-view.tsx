import Container from "@/shared/components/ui/container";
import { FeatureShowcase } from "./feature-showcase";
import { LandingBackdrop } from "./landing-backdrop";
import { LandingHero } from "./landing-hero";
import { MobileAuthActions } from "./landing-auth-actions";

export function LandingView() {
  return (
    <Container className="relative flex min-h-dvh w-full flex-col overflow-hidden">
      <LandingBackdrop />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 md:px-10 md:pb-10">
        <LandingHero />
        <FeatureShowcase />
        <MobileAuthActions className="relative z-30 md:hidden" />
      </div>
    </Container>
  );
}
