"use client";

import { Textarea } from "@/shared/components/ui/textarea";
import {
  MAX_ANSWER_LENGTH,
  type AnswerValue,
} from "@/features/symptoms/domain/questions";

type TextAnswerProps = {
  label: string;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function TextAnswer({ label, value, onChange }: TextAnswerProps) {
  return (
    <Textarea
      aria-label={label}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      placeholder="در صورت تمایل بنویسید…"
      maxLength={MAX_ANSWER_LENGTH}
      className="min-h-24 text-sm"
    />
  );
}
