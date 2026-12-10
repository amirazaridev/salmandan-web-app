import type { Category } from "@/features/reminders/domain/reminders";
import { UNKNOWN_CATEGORY } from "@/features/reminders/domain/reminders";
import type { Reminder } from "@/shared/types/reminder";

import { ReminderCard } from "./reminder-card";

type RemindersListProps = {
  reminders: Reminder[];
  categoryIndex: Map<string, Category>;
  pendingId: string | null;
  onToggle: (reminder: Reminder) => void;
  onEdit: (reminder: Reminder) => void;
  onDelete: (reminder: Reminder) => void;
};

export function RemindersList({
  reminders,
  categoryIndex,
  pendingId,
  onToggle,
  onEdit,
  onDelete,
}: RemindersListProps) {
  return (
    <div className="flex flex-col gap-3">
      {reminders.map((reminder) => (
        <ReminderCard
          key={reminder.id}
          reminder={reminder}
          category={categoryIndex.get(reminder.category) ?? UNKNOWN_CATEGORY}
          pending={pendingId === reminder.id}
          onToggle={() => onToggle(reminder)}
          onEdit={() => onEdit(reminder)}
          onDelete={() => onDelete(reminder)}
        />
      ))}
    </div>
  );
}
