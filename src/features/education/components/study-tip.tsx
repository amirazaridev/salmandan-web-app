import { HugeiconsIcon } from "@hugeicons/react";
import { LightbulbIcon } from "@hugeicons/core-free-icons";

import { studyTip } from "@/features/education/data/education-data";

export function StudyTip() {
  return (
    <div
      role="note"
      className="rounded-card to-primary-100/40 flex items-center gap-2.5 border border-white/60 bg-linear-to-b from-white/70 via-white/50 px-3.5 py-2.5 shadow-xs backdrop-blur-xl"
    >
      <HugeiconsIcon
        icon={LightbulbIcon}
        className="text-warning size-5 shrink-0"
        strokeWidth={1.8}
      />
      <p className="text-primary-900/75 xs:text-[0.72rem] text-[0.68rem] leading-relaxed">
        {studyTip}
      </p>
    </div>
  );
}
