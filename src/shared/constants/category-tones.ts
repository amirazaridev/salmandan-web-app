export type CategoryTone = "blue" | "green" | "orange" | "purple" | "info";

type ToneStyles = {
  surface: string;
  icon: string;
  badge: string;
  placeholder: string;
  formIcon: string;
};

export const CATEGORY_TONE_STYLES: Record<CategoryTone, ToneStyles> = {
  blue: {
    surface: "from-primary-100/90 to-primary-50/70",
    icon: "text-primary-600",
    badge: "bg-primary-soft text-primary-800",
    placeholder:
      "from-primary-50 via-primary-100 to-primary-300/80 text-primary-600",
    formIcon: "bg-primary-100 text-primary-600",
  },
  green: {
    surface: "from-success-soft to-success/10",
    icon: "text-success",
    badge: "bg-success-soft text-success",
    placeholder: "from-success-soft via-success/10 to-success/35 text-success",
    formIcon: "bg-success-soft text-success",
  },
  orange: {
    surface: "from-warning-soft to-warning/10",
    icon: "text-warning",
    badge: "bg-warning-soft text-warning",
    placeholder: "from-warning-soft via-warning/15 to-warning/40 text-warning",
    formIcon: "bg-warning-soft text-warning",
  },
  purple: {
    surface: "from-purple-soft to-purple/10",
    icon: "text-purple",
    badge: "bg-purple-soft text-purple",
    placeholder: "from-purple-soft via-purple/10 to-purple/35 text-purple",
    formIcon: "bg-purple-soft text-purple",
  },
  info: {
    surface: "from-info-soft to-info/10",
    icon: "text-info",
    badge: "bg-info-soft text-info",
    placeholder: "from-info-soft via-info/15 to-info/40 text-info",
    formIcon: "bg-info-soft text-info",
  },
};

export function normalizeCategoryTone(tone: string): CategoryTone {
  return tone in CATEGORY_TONE_STYLES ? (tone as CategoryTone) : "blue";
}
