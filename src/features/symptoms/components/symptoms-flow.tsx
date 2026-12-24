"use client";

import type { Answers } from "@/features/symptoms/domain/questions";
import { isSafetyAnswer } from "@/features/symptoms/domain/safety";
import { useSymptomFlow } from "@/features/symptoms/hooks/use-symptom-flow";
import { SymptomsSkeleton } from "@/shared/components/skeletons/symptoms-skeleton";
import { useIsClient } from "@/shared/hooks/use-is-client";

import { FlowActions } from "./flow-actions";
import { FlowProgress } from "./flow-progress";
import { QuestionStep } from "./question-step";
import { SafetyNotice } from "./safety-notice";
import { SuccessScreen } from "./success-screen";
import { SummaryScreen } from "./summary-screen";

type SymptomsFlowProps = {
  initialAnswers?: Answers;
  alreadyRecorded?: boolean;
};

export function SymptomsFlow({
  initialAnswers = {},
  alreadyRecorded = false,
}: SymptomsFlowProps) {
  const isClient = useIsClient();

  if (!isClient) {
    return <SymptomsSkeleton />;
  }

  return (
    <SymptomsFlowContent
      initialAnswers={initialAnswers}
      alreadyRecorded={alreadyRecorded}
    />
  );
}

function SymptomsFlowContent({
  initialAnswers = {},
  alreadyRecorded = false,
}: SymptomsFlowProps) {
  const flow = useSymptomFlow({ initialAnswers, alreadyRecorded });
  const answer = flow.answers[flow.current.id] ?? null;

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8 lg:pt-8">
      {flow.phase === "questions" ? (
        <>
          {flow.isEditing ? (
            <h1 className="text-foreground-strong px-1 text-lg font-bold sm:text-xl">
              ویرایش علائم امروز
            </h1>
          ) : null}

          <FlowProgress
            questionNumber={flow.questionNumber}
            totalQuestions={flow.totalQuestions}
            percent={flow.positionPercent}
          />

          <QuestionStep
            key={flow.current.id}
            question={flow.current}
            value={answer}
            onChange={flow.answer}
            focusOnMount={flow.stepIndex > 0}
          />

          {isSafetyAnswer(flow.current.id, answer) ? <SafetyNotice /> : null}

          <FlowActions
            onBack={flow.back}
            onNext={flow.next}
            backDisabled={flow.stepIndex === 0}
            nextDisabled={!flow.canContinue}
          />
        </>
      ) : flow.phase === "summary" ? (
        <SummaryScreen
          steps={flow.steps}
          answers={flow.answers}
          onEdit={flow.edit}
          onFinal={flow.submit}
          saving={flow.saving}
          editing={flow.isEditing}
        />
      ) : (
        <SuccessScreen record={flow.record} editing={flow.isEditing} />
      )}
    </main>
  );
}
