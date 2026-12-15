"use client";

import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import type {
  AnswerValue,
  QuestionOption,
} from "@/features/symptoms/domain/questions";

import { QuestionIconGlyph } from "./question-icon";

type CountOptionsProps = {
  label: string;
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function CountOptions({
  label,
  options,
  value,
  onChange,
}: CountOptionsProps) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/55 p-3 sm:p-4">
      <div className="text-primary-700 mb-3 flex items-center justify-center gap-2">
        <QuestionIconGlyph name="water" className="size-6" />
        <span className="text-xs font-semibold">{label}</span>
      </div>

      <RadioGroup
        value={value ?? ""}
        onValueChange={onChange}
        aria-label={label}
        className="grid grid-cols-5 gap-2"
      >
        {options.map((option) => (
          <RadioGroupItem
            key={option.value}
            value={option.value}
            className="text-primary-800 data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-600 data-[state=checked]:shadow-primary flex size-12 items-center justify-center rounded-xl border border-white/70 bg-white/75 text-base font-bold transition-all duration-200 hover:bg-white active:scale-95 data-[state=checked]:text-white sm:size-13"
          >
            {option.label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  );
}
