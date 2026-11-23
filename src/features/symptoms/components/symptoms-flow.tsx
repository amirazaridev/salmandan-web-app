"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/ui/button";
import {
  baseQuestions,
  buildSteps,
  followUpIdsByBase,
  isSafetyAnswer,
  type AnswerValue,
  type Answers,
} from "@/features/symptoms/data/questions";
import {
  saveSymptomsAction,
  type SymptomRecordDTO,
} from "@/features/symptoms/actions/save-symptoms";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "@/features/symptoms/lib/draft";
import { dayKeyInTehran } from "@/shared/lib/date";
import { QuestionStep } from "@/features/symptoms/components/question-step";
import { SafetyNotice } from "@/features/symptoms/components/safety-notice";
import {
  SuccessScreen,
  SummaryScreen,
} from "@/features/symptoms/components/summary-screen";

type Phase = "questions" | "summary" | "done";

type SymptomsFlowProps = {
  /** Answers already saved for today, used to edit an existing record. */
  initialAnswers?: Answers;
  alreadyRecorded?: boolean;
};

export function SymptomsFlow({
  initialAnswers = {},
  alreadyRecorded = false,
}: SymptomsFlowProps) {
  const router = useRouter();
  // Freeze the mode on mount: router.refresh() makes `alreadyRecorded` true
  // after a first-time save, which must not rewrite the success copy as an edit.
  const [isEditing, setIsEditing] = useState(
    alreadyRecorded && Object.keys(initialAnswers).length > 0,
  );
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [currentId, setCurrentId] = useState<string>(baseQuestions[0].id);
  const [phase, setPhase] = useState<Phase>(isEditing ? "summary" : "questions");
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [record, setRecord] = useState<SymptomRecordDTO | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [dayKey, setDayKey] = useState(() => dayKeyInTehran());
  // Keep the first save time; autosave must not refresh a draft's lifetime.
  const draftStartedAt = useRef<number | null>(null);

  useEffect(() => {
    const draft = loadDraft();
    draftStartedAt.current = draft?.savedAt ?? Date.now();
    const timer = setTimeout(() => {
      // A draft may only add/change answers, never erase answers saved on the
      // server. Otherwise an unfinished draft could silently wipe parts of
      // today's record on the final submit. The day is re-checked here in case
      // midnight passed between loading the draft and this timer.
      if (draft && draft.date === dayKeyInTehran()) {
        setAnswers((previous) => {
          const merged: Answers = { ...previous };

          for (const [id, value] of Object.entries(draft.answers)) {
            if (typeof value === "string" && value.trim() !== "") {
              merged[id] = value;
            }
          }

          for (const [baseId, followUpId] of Object.entries(followUpIdsByBase)) {
            if (merged[baseId] !== "yes") delete merged[followUpId];
          }

          return merged;
        });
        setCurrentId(draft.currentId);
        setPhase(draft.phase);
      }
      setHydrated(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const steps = useMemo(() => buildSteps(answers), [answers]);

  useEffect(() => {
    if (!hydrated || phase === "done") return;
    saveDraft({
      date: dayKey,
      answers,
      currentId,
      phase,
      questionIds: steps.map((step) => step.id),
      savedAt: draftStartedAt.current ?? Date.now(),
    });
  }, [hydrated, answers, currentId, phase, steps]);

  // A tab can stay open across midnight. Reset the flow when the API's day
  // changes so yesterday's answers cannot reappear as today's draft.
  useEffect(() => {
    const checkDay = () => {
      const current = dayKeyInTehran();
      if (current === dayKey) return;

      clearDraft();
      draftStartedAt.current = Date.now();
      setDayKey(current);
      setIsEditing(false);
      setAnswers({});
      setCurrentId(baseQuestions[0].id);
      setPhase("questions");
      setSaving(false);
      setServerError(null);
      setRecord(null);
      setHydrated(true);
      router.refresh();
    };

    const timer = setInterval(checkDay, 60_000);
    document.addEventListener("visibilitychange", checkDay);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", checkDay);
    };
  }, [dayKey, router]);

  const foundIndex = steps.findIndex((step) => step.id === currentId);
  const index = foundIndex === -1 ? 0 : foundIndex;
  const current = steps[index];
  const progress = Math.round(((index + 1) / steps.length) * 100);
  const canContinue = Boolean(current.optional || answers[current.id] != null);

  const handleAnswer = (value: AnswerValue) => {
    setAnswers((previous) => {
      const next = { ...previous, [current.id]: value };
      const followUpId = followUpIdsByBase[current.id];

      if (followUpId && value !== "yes") delete next[followUpId];

      return next;
    });
  };

  const handleNext = () => {
    if (!canContinue) return;

    if (index === steps.length - 1) {
      setPhase("summary");
      return;
    }

    setCurrentId(steps[index + 1].id);
  };

  const handleBack = () => {
    if (index === 0) return;
    setCurrentId(steps[index - 1].id);
  };

  const handleEdit = () => {
    setCurrentId(baseQuestions[0].id);
    setPhase("questions");
  };

  const handleFinal = async () => {
    setSaving(true);
    setServerError(null);

    const result = await saveSymptomsAction(answers);

    if (!result.ok) {
      setServerError(result.message ?? "ثبت علائم با خطا مواجه شد.");
      setSaving(false);
      return;
    }

    clearDraft();
    setRecord(result.record ?? null);
    setPhase("done");
    setSaving(false);
    router.refresh();
  };

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8 lg:pt-8">
      {phase === "questions" ? (
        <>
          {isEditing ? (
            <h1 className="text-foreground-strong px-1 text-lg font-bold sm:text-xl">
              ویرایش علائم امروز
            </h1>
          ) : null}
          <div className="px-1">
            <div className="text-primary-700 mb-1.5 flex items-center justify-between text-xs font-semibold">
              <span>
                مرحله {index + 1} از {steps.length}
              </span>
              <span>{progress}٪</span>
            </div>
            <div className="bg-primary-100/70 rounded-pill h-2 overflow-hidden">
              <div
                className="bg-primary-600 rounded-pill h-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-subtle-foreground mt-1.5 text-center text-[11px]">
              پاسخهایتان تا ثبت نهایی در همین دستگاه ذخیره میشود.
            </p>
          </div>

          <QuestionStep
            key={current.id}
            question={current}
            value={answers[current.id] ?? null}
            onChange={handleAnswer}
          />

          {isSafetyAnswer(current.id, answers[current.id] ?? null) ? (
            <SafetyNotice />
          ) : null}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button
              type="button"
              variant="secondary"
              size="full"
              onClick={handleBack}
              disabled={index === 0}
              className="h-12 gap-1.5 text-sm lg:h-14 lg:text-base"
            >
              بازگشت
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-4"
                strokeWidth={2}
              />
            </Button>
            <Button
              type="button"
              variant="primary"
              size="full"
              onClick={handleNext}
              disabled={!canContinue}
              className="h-12 gap-1.5 text-sm lg:h-14 lg:text-base"
            >
              مرحله بعد
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                className="size-4"
                strokeWidth={2}
              />
            </Button>
          </div>
        </>
      ) : phase === "summary" ? (
        <>
          <SummaryScreen
            steps={steps}
            answers={answers}
            onEdit={handleEdit}
            onFinal={handleFinal}
            saving={saving}
            editing={isEditing}
          />
          {serverError && (
            <p
              role="alert"
              className="bg-danger/10 text-danger rounded-2xl px-3 py-2 text-center text-xs font-bold"
            >
              {serverError}
            </p>
          )}
        </>
      ) : (
        <SuccessScreen record={record} editing={isEditing} />
      )}
    </main>
  );
}
