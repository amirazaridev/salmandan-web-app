"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import {
  baseQuestions,
  buildSteps,
  followUpIdsByBase,
  type AnswerValue,
  type Answers,
} from "@/features/symptoms/domain/questions";
import { isSafetyAnswer } from "@/features/symptoms/domain/scoring";
import { saveSymptomsAction } from "@/features/symptoms/actions/save-symptoms";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "@/features/symptoms/domain/draft";
import { dayKeyInTehran } from "@/shared/lib/date";
import { SYMPTOM_MESSAGES } from "@/shared/constants/messages";
import { QuestionStep } from "@/features/symptoms/components/question-step";
import { SafetyNotice } from "@/features/symptoms/components/safety-notice";
import {
  SuccessScreen,
  SummaryScreen,
} from "@/features/symptoms/components/summary-screen";

type Phase = "questions" | "summary" | "done";

type SymptomsFlowProps = {
  initialAnswers?: Answers;
  alreadyRecorded?: boolean;
};

const subscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function SymptomsFlow({
  initialAnswers = {},
  alreadyRecorded = false,
}: SymptomsFlowProps) {
  const router = useRouter();
  const isClient = useIsClient();
  const [isEditing, setIsEditing] = useState(
    alreadyRecorded && Object.keys(initialAnswers).length > 0,
  );
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [currentId, setCurrentId] = useState<string>(baseQuestions[0].id);
  const [phase, setPhase] = useState<Phase>(
    isEditing ? "summary" : "questions",
  );
  const [saving, setSaving] = useState(false);
  const [record, setRecord] = useState<SymptomRecordDTO | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [restoredSavedAt, setRestoredSavedAt] = useState<number | null>(null);
  const [dayKey, setDayKey] = useState(() => dayKeyInTehran());
  const draftStartedAt = useRef<number | null>(null);

  if (isClient && !hydrated) {
    setHydrated(true);

    const draft = loadDraft();
    if (draft && draft.date === dayKey) {
      const merged: Answers = { ...answers };

      for (const [id, value] of Object.entries(draft.answers)) {
        if (typeof value === "string" && value.trim() !== "") {
          merged[id] = value;
        }
      }

      for (const [baseId, followUpId] of Object.entries(followUpIdsByBase)) {
        if (merged[baseId] !== "yes") delete merged[followUpId];
      }

      setRestoredSavedAt(draft.savedAt ?? null);
      setAnswers(merged);
      setCurrentId(draft.currentId);
      setPhase(draft.phase);
    }
  }

  const steps = useMemo(() => buildSteps(answers), [answers]);

  useEffect(() => {
    if (!hydrated || phase === "done") return;

    draftStartedAt.current ??= restoredSavedAt ?? Date.now();

    saveDraft({
      date: dayKey,
      answers,
      currentId,
      phase,
      questionIds: steps.map((step) => step.id),
      savedAt: draftStartedAt.current,
    });
  }, [hydrated, answers, currentId, phase, steps, dayKey, restoredSavedAt]);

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

    const result = await saveSymptomsAction(answers);

    if (!result.ok) {
      if (result.unauthorized) {
        router.replace("/login");
        return;
      }

      toast.error(result.message ?? SYMPTOM_MESSAGES.saveFailed);
      setSaving(false);
      return;
    }

    clearDraft();
    setRecord(result.data);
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
        <SummaryScreen
          steps={steps}
          answers={answers}
          onEdit={handleEdit}
          onFinal={handleFinal}
          saving={saving}
          editing={isEditing}
        />
      ) : (
        <SuccessScreen record={record} editing={isEditing} />
      )}
    </main>
  );
}
