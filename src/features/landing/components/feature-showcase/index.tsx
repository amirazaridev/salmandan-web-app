import { FeatureGrid } from "./feature-grid";
import { FeatureSlider } from "./feature-slider";

export function FeatureShowcase() {
  return (
    <div className="relative z-20 pb-2 sm:pb-10 lg:mt-0 lg:pb-0">
      {/* For mobile */}
      <div className="lg:hidden">
        <FeatureSlider />
      </div>

      {/* For desktop */}
      <div className="hidden lg:block">
        <FeatureGrid />
      </div>
    </div>
  );
}
