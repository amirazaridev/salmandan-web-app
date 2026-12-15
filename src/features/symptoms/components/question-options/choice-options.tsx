"use client";

import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { cn } from "@/shared/lib/utils";
import type {
  AnswerValue,
  QuestionOption,
} from "@/features/symptoms/domain/questions";

import { QuestionIconGlyph } from "./question-icon";

type ChoiceOptionsProps = {
  label: string;
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

function columnClass(count: number): string {
  return count === 3 || count === 5 ? "grid-cols-3" : "grid-cols-2";
}

export function ChoiceOptions({
  label,
  options,
  value,
  onChange,
}: ChoiceOptionsProps) {
  return (
    <RadioGroup
      value={value ?? ""}
      onValueChange={onChange}
      aria-label={label}
      className={cn("grid gap-2.5", columnClass(options.length))}
    >
      {options.map((option) => (
        <RadioGroupItem
          key={option.value}
          value={option.value}
          className={cn(
            "text-foreground-strong flex min-h-18 flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/70 bg-white/60 px-2 py-3 text-center transition-all duration-300 hover:bg-white/85 active:scale-95",
            "data-[state=checked]:border-primary-400 data-[state=checked]:bg-primary-50 data-[state=checked]:text-primary-800 data-[state=checked]:ring-primary-200 data-[state=checked]:shadow-sm data-[state=checked]:ring-2",
          )}
        >
          {option.icon ? (
            <QuestionIconGlyph
              name={option.icon}
              className="text-primary-600 size-6"
            />
          ) : option.emoji ? (
            <span className="text-2xl">{option.emoji}</span>
          ) : null}

          <span className="text-xs leading-tight font-semibold">
            {option.label}
          </span>
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}
