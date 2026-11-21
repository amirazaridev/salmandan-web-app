import { cn } from "@/shared/lib/utils";

export type NotificationTab = "all" | "unread" | "read";

type NotificationTabsProps = {
  active: NotificationTab;
  counts: Record<NotificationTab, number>;
  onChange: (value: NotificationTab) => void;
};

const tabs: { value: NotificationTab; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "unread", label: "نخوانده" },
  { value: "read", label: "خوانده شده" },
];

export function NotificationTabs({
  active,
  counts,
  onChange,
}: NotificationTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="دستهبندی اعلانها"
      className="grid grid-cols-3 gap-1 rounded-pill border border-white/70 bg-white/60 p-1 shadow-xs backdrop-blur-xl"
    >
      {tabs.map((tab) => {
        const selected = active === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.value)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-pill px-1 py-2 text-[0.7rem] font-semibold transition-all duration-300 active:scale-95 sm:text-xs",
              selected
                ? "bg-primary-600 text-white shadow-primary"
                : "text-primary-700 hover:bg-white/75",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full text-[0.65rem] font-bold",
                selected ? "bg-white/25 text-white" : "bg-primary-100/80",
              )}
            >
              {counts[tab.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
