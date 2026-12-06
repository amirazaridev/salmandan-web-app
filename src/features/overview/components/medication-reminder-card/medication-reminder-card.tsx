import { HugeiconsIcon } from "@hugeicons/react";
import { Notification03Icon } from "@hugeicons/core-free-icons";

import { GlassCard } from "@/shared/components/ui/glass-card";
import type { TodayMedications } from "@/features/reminders/domain/types";
import { MedicationCardAside } from "./medication-card-aside";
import { MedicationRow } from "./medication-row";

type MedicationReminderCardProps = {
  today: TodayMedications | null;
};

export function MedicationReminderCard({ today }: MedicationReminderCardProps) {
  const pills = (today?.items ?? []).filter((item) => item.category === "pill");
  const takenCount = pills.filter((item) => item.done).length;

  return (
    <GlassCard glass="card" className="xs:p-4 p-3 sm:p-5 lg:p-6">
      <div className="xs:flex-row xs:items-center flex flex-col gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-start gap-2">
            <span className="bg-primary-100/70 text-primary-700 flex size-8 items-center justify-center rounded-full">
              <HugeiconsIcon
                icon={Notification03Icon}
                className="size-4.5"
                strokeWidth={1.8}
              />
            </span>
            <h2 className="text-foreground-strong text-base font-bold sm:text-lg lg:text-xl">
              یادآوری داروها
            </h2>
          </div>

          <div className="border-primary-200/60 divide-primary-200/50 mt-3 divide-y border-t">
            {pills.length > 0 ? (
              pills.map((medication) => (
                <MedicationRow key={medication.id} medication={medication} />
              ))
            ) : (
              <p className="text-subtle-foreground py-3 text-xs leading-relaxed">
                یادآوری داروی دیگری برای امروز وجود ندارد.
              </p>
            )}
          </div>

          {pills.length > 0 ? (
            <p className="text-subtle-foreground mt-2 text-xs">
              از {pills.length} داروی پیشِرو، {takenCount} مصرف شد.
            </p>
          ) : null}
        </div>

        <MedicationCardAside />
      </div>
    </GlassCard>
  );
}
