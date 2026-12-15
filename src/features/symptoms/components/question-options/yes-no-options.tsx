"use client";

import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import type {
  AnswerValue,
  QuestionOption,
} from "@/features/symptoms/domain/questions";

type YesNoOptionsProps = {
  label: string;
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function YesNoOptions({
  label,
  options,
  value,
  onChange,
}: YesNoOptionsProps) {
  return (
    <RadioGroup
      value={value ?? ""}
      onValueChange={onChange}
      aria-label={label}
      className="grid grid-cols-2 gap-3"
    >
      {options.map((option) => (
        <RadioGroupItem
          key={option.value}
          value={option.value}
          className="rounded-pill border-primary-400/80 text-primary-700 hover:border-primary-500 hover:text-primary-800 data-[state=checked]:from-primary-500 data-[state=checked]:via-primary-600 data-[state=checked]:to-primary-700 data-[state=checked]:shadow-primary flex h-14 w-full items-center justify-center gap-2.5 border bg-white/20 px-5 text-base font-bold transition-all duration-500 hover:bg-white/40 data-[state=checked]:border-0 data-[state=checked]:bg-linear-to-b data-[state=checked]:text-white"
        >
          {option.label}
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}
