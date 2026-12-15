"use client";

import { useEffect, useRef } from "react";

import { Badge } from "@/shared/components/ui/badge";
import { GlassCard } from "@/shared/components/ui/glass-card";
import type {
  AnswerValue,
  Question,
} from "@/features/symptoms/domain/questions";

import { ChoiceOptions } from "./question-options/choice-options";
import { CountOptions } from "./question-options/count-options";
import { FaceOptions } from "./question-options/face-options";
import { TextAnswer } from "./question-options/text-answer";
import { YesNoOptions } from "./question-options/yes-no-options";

type QuestionStepProps = {
  question: Question;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
  focusOnMount?: boolean;
};

export function QuestionStep({
  question,
  value,
  onChange,
  focusOnMount = false,
}: QuestionStepProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const options = question.options ?? [];

  useEffect(() => {
    if (!focusOnMount) return;

    headingRef.current?.focus();
  }, [focusOnMount]);

  const optionsProps = {
    label: question.title,
    options,
    value,
    onChange,
  };

  return (
    <GlassCard glass="card" className="px-4 py-6 sm:px-5">
      {question.section ? (
        <Badge variant="secondary" className="mx-auto mb-4 h-8 px-3 text-xs">
          {question.section}
        </Badge>
      ) : null}

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-foreground-strong text-center text-xl leading-relaxed font-bold outline-none sm:text-2xl"
      >
        {question.title}
      </h2>

      {question.hint ? (
        <p className="text-subtle-foreground mt-2 text-center text-xs">
          {question.hint}
        </p>
      ) : null}

      <div className="mt-6">
        {question.kind === "faces" ? (
          <FaceOptions {...optionsProps} />
        ) : question.kind === "yesno" ? (
          <YesNoOptions {...optionsProps} />
        ) : question.kind === "count" ? (
          <CountOptions {...optionsProps} />
        ) : question.kind === "text" ? (
          <TextAnswer
            label={question.title}
            value={value}
            onChange={onChange}
          />
        ) : (
          <ChoiceOptions {...optionsProps} />
        )}
      </div>
    </GlassCard>
  );
}
