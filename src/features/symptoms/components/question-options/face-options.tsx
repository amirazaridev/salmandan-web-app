"use client";

import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { cn } from "@/shared/lib/utils";
import type {
  AnswerValue,
  OptionTone,
  QuestionOption,
} from "@/features/symptoms/domain/questions";

const TONE_CLASSES: Record<OptionTone, string> = {
  green: "bg-success-soft",
  blue: "bg-primary-100/85",
  yellow: "bg-warning-soft",
  orange: "bg-warning/20",
  red: "bg-danger-soft",
  purple: "bg-purple-soft",
};

type FaceOptionsProps = {
  label: string;
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function FaceOptions({
  label,
  options,
  value,
  onChange,
}: FaceOptionsProps) {
  return (
    <RadioGroup
      value={value ?? ""}
      onValueChange={onChange}
      aria-label={label}
      className="flex items-start justify-between gap-1"
    >
      {options.map((option) => (
        <RadioGroupItem
          key={option.value}
          value={option.value}
          className="group flex min-w-0 flex-1 flex-col items-center gap-2 rounded-2xl px-0.5 py-1.5 transition-transform duration-200 active:scale-95"
        >
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-full border border-white/70 text-2xl shadow-sm backdrop-blur-sm transition-all duration-300 sm:size-14 sm:text-3xl",
              option.tone ? TONE_CLASSES[option.tone] : "bg-white/70",
              "group-data-[state=checked]:ring-primary-300 group-data-[state=checked]:scale-110 group-data-[state=checked]:shadow-md group-data-[state=checked]:ring-4",
            )}
          >
            {option.emoji}
          </span>

          <span className="text-subtle-foreground group-data-[state=checked]:text-primary-800 text-center text-xs leading-tight font-semibold">
            {option.label}
          </span>
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}
