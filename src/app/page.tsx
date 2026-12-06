import { LandingView } from "@/features/landing/components/landing-view";
import { redirectIfAuthenticated } from "@/server/auth/session";

export default async function LandingPage() {
  await redirectIfAuthenticated();

  return <LandingView />;
}
