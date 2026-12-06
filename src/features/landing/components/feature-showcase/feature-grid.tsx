import { FEATURES } from "../../constants";
import { FeatureCard } from "./feature-card";

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {FEATURES.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} variant="tile" />
      ))}
    </div>
  );
}
