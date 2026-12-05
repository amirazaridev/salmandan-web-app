import { HugeiconsIcon } from "@hugeicons/react";
import { GlassWaterIcon } from "@hugeicons/core-free-icons";

import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { Textarea } from "@/shared/components/ui/textarea";
import { cn } from "@/shared/lib/utils";
import type {
  AnswerValue,
  OptionTone,
  Question,
  QuestionOption,
} from "@/features/symptoms/domain/questions";

const toneClasses: Record<OptionTone, string> = {
  green: "bg-green-100/85",
  blue: "bg-sky-100/85",
  yellow: "bg-amber-100/85",
  orange: "bg-orange-100/85",
  red: "bg-rose-100/85",
  purple: "bg-violet-100/85",
};

type QuestionStepProps = {
  question: Question;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

function FaceOptions({
  options,
  value,
  onChange,
}: {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-1">
      {options.map((option) => {
        const selected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className="flex min-w-0 flex-1 flex-col items-center gap-2 rounded-2xl px-0.5 py-1.5 transition-transform duration-200 active:scale-95"
          >
            <span
              className={cn(
                "flex size-12 items-center justify-center rounded-full border border-white/70 text-2xl shadow-sm backdrop-blur-sm transition-all duration-300 sm:size-14 sm:text-3xl",
                option.tone ? toneClasses[option.tone] : "bg-white/70",
                selected && "ring-primary-300 scale-110 shadow-md ring-4",
              )}
            >
              {option.emoji}
            </span>
            <span
              className={cn(
                "text-center text-xs leading-tight font-semibold",
                selected ? "text-primary-800" : "text-subtle-foreground",
              )}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ChoiceOptions({
  options,
  value,
  onChange,
}: {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
}) {
  const columns =
    options.length === 3 || options.length === 5
      ? "grid-cols-3"
      : "grid-cols-2";

  return (
    <div className={cn("grid gap-2.5", columns)}>
      {options.map((option) => {
        const selected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex min-h-18 flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all duration-300 active:scale-95",
              selected
                ? "border-primary-400 bg-primary-50 text-primary-800 ring-primary-200 shadow-sm ring-2"
                : "text-foreground-strong border-white/70 bg-white/60 hover:bg-white/85",
            )}
          >
            {option.icon ? (
              <HugeiconsIcon
                icon={option.icon}
                className="text-primary-600 size-6"
                strokeWidth={1.7}
              />
            ) : option.emoji ? (
              <span className="text-2xl">{option.emoji}</span>
            ) : null}
            <span className="text-xs leading-tight font-semibold">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function CountOptions({
  options,
  value,
  onChange,
}: {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/55 p-3 sm:p-4">
      <div className="text-primary-700 mb-3 flex items-center justify-center gap-2">
        <HugeiconsIcon
          icon={GlassWaterIcon}
          className="size-6"
          strokeWidth={1.7}
        />
        <span className="text-xs font-semibold">تعداد لیوانها</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {options.map((option) => {
          const selected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex size-12 items-center justify-center rounded-xl border text-base font-bold transition-all duration-200 active:scale-95 sm:size-13",
                selected
                  ? "border-primary-600 bg-primary-600 shadow-primary text-white"
                  : "text-primary-800 border-white/70 bg-white/75 hover:bg-white",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function QuestionStep({ question, value, onChange }: QuestionStepProps) {
  const options = question.options ?? [];

  return (
    <GlassCard glass="card" className="px-4 py-6 sm:px-5">
      {question.section ? (
        <Badge variant="secondary" className="mx-auto mb-4 h-8 px-3 text-xs">
          {question.section}
        </Badge>
      ) : null}

      <h2 className="text-foreground-strong text-center text-xl leading-relaxed font-bold sm:text-2xl">
        {question.title}
      </h2>

      {question.hint ? (
        <p className="text-subtle-foreground mt-2 text-center text-xs">
          {question.hint}
        </p>
      ) : null}

      <div className="mt-6">
        {question.kind === "faces" ? (
          <FaceOptions options={options} value={value} onChange={onChange} />
        ) : question.kind === "yesno" ? (
          <div className="grid grid-cols-2 gap-3">
            {options.map((option) => (
              <Button
                key={option.value}
                type="button"
                aria-pressed={value === option.value}
                variant={value === option.value ? "primary" : "secondary"}
                size="full"
                onClick={() => onChange(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        ) : question.kind === "count" ? (
          <CountOptions options={options} value={value} onChange={onChange} />
        ) : question.kind === "text" ? (
          <Textarea
            value={value ?? ""}
            onChange={(event) => onChange(event.target.value)}
            placeholder="در صورت تمایل بنویسید…"
            maxLength={500}
            className="min-h-24 text-sm"
          />
        ) : (
          <ChoiceOptions options={options} value={value} onChange={onChange} />
        )}
      </div>
    </GlassCard>
  );
}
