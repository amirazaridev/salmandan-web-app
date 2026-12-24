"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { saveSymptomsAction } from "@/features/symptoms/actions/save-symptoms";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "@/features/symptoms/domain/draft";
import {
  BASE_QUESTION_IDS,
  FIRST_QUESTION_ID,
  baseIdOf,
  buildSteps,
  isKnownQuestionId,
  pruneFollowUpAnswers,
  type AnswerValue,
  type Answers,
  type Question,
} from "@/features/symptoms/domain/questions";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { SYMPTOM_MESSAGES } from "@/shared/constants/messages";
import { ROUTES } from "@/shared/constants/routes";
import { useDayRollover } from "@/shared/hooks/use-day-rollover";
import { dayKeyInTehran } from "@/shared/lib/date";

export type SymptomPhase = "questions" | "summary" | "done";

const DRAFT_SAVE_DELAY_MS = 400;
const TOTAL_QUESTIONS = BASE_QUESTION_IDS.length;

type InitialFlowState = {
  answers: Answers;
  currentId: string;
  phase: SymptomPhase;
  savedAt: number | null;
};

/**
 * This hook must only mount on the client (SymptomsFlow gates it behind
 * useIsClient), so the draft can be read once in a lazy initializer instead of
 * being restored from render or an effect.
 */
function createInitialState(
  initialAnswers: Answers,
  alreadyRecorded: boolean,
): InitialFlowState {
  const editing = alreadyRecorded && Object.keys(initialAnswers).length > 0;
  const draft = loadDraft();

  if (draft) {
    return {
      answers: { ...initialAnswers, ...draft.answers },
      currentId: draft.currentId,
      phase: draft.phase,
      savedAt: draft.savedAt,
    };
  }

  return {
    answers: initialAnswers,
    currentId: FIRST_QUESTION_ID,
    phase: editing ? "summary" : "questions",
    savedAt: null,
  };
}

type UseSymptomFlowOptions = {
  initialAnswers: Answers;
  alreadyRecorded: boolean;
};

export type SymptomFlow = {
  phase: SymptomPhase;
  isEditing: boolean;
  answers: Answers;
  steps: Question[];
  current: Question;
  stepIndex: number;
  questionNumber: number;
  totalQuestions: number;
  positionPercent: number;
  canContinue: boolean;
  saving: boolean;
  record: SymptomRecordDTO | null;
  answer: (value: AnswerValue) => void;
  next: () => void;
  back: () => void;
  edit: () => void;
  submit: () => Promise<void>;
};

export function useSymptomFlow({
  initialAnswers,
  alreadyRecorded,
}: UseSymptomFlowOptions): SymptomFlow {
  const router = useRouter();

  const [initial] = useState(() =>
    createInitialState(initialAnswers, alreadyRecorded),
  );
  const [dayKey, setDayKey] = useState(() => dayKeyInTehran());
  const [isEditing, setIsEditing] = useState(
    alreadyRecorded && Object.keys(initialAnswers).length > 0,
  );
  const [answers, setAnswers] = useState<Answers>(initial.answers);
  const [currentId, setCurrentId] = useState<string>(initial.currentId);
  const [phase, setPhase] = useState<SymptomPhase>(initial.phase);
  const [saving, setSaving] = useState(false);
  const [record, setRecord] = useState<SymptomRecordDTO | null>(null);
  const startedAt = useRef<number | null>(initial.savedAt);

  const steps = useMemo(() => buildSteps(answers), [answers]);

  const foundIndex = steps.findIndex((step) => step.id === currentId);
  const stepIndex = foundIndex === -1 ? 0 : foundIndex;
  const current = steps[stepIndex];
  const questionNumber = BASE_QUESTION_IDS.indexOf(baseIdOf(current.id)) + 1;
  const positionPercent = Math.round((questionNumber / TOTAL_QUESTIONS) * 100);

  const currentAnswer = answers[current.id] ?? null;
  const canContinue =
    current.optional === true ||
    (typeof currentAnswer === "string" && currentAnswer.trim() !== "");

  useEffect(() => {
    if (phase === "done") return;

    startedAt.current ??= Date.now();

    const timer = window.setTimeout(() => {
      saveDraft({
        date: dayKey,
        answers,
        currentId,
        phase,
        savedAt: startedAt.current ?? Date.now(),
      });
    }, DRAFT_SAVE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [answers, currentId, phase, dayKey]);

  const handleRollover = useCallback(
    (nextDayKey: string) => {
      clearDraft();
      startedAt.current = Date.now();
      setDayKey(nextDayKey);
      setIsEditing(false);
      setAnswers({});
      setCurrentId(FIRST_QUESTION_ID);
      setPhase("questions");
      setSaving(false);
      setRecord(null);
      router.refresh();
    },
    [router],
  );

  useDayRollover(handleRollover);

  const answer = (value: AnswerValue) => {
    setAnswers((previous) =>
      pruneFollowUpAnswers({ ...previous, [current.id]: value }),
    );
  };

  const next = () => {
    if (!canContinue) return;

    if (stepIndex === steps.length - 1) {
      setPhase("summary");
      return;
    }

    setCurrentId(steps[stepIndex + 1].id);
  };

  const back = () => {
    if (stepIndex === 0) return;

    setCurrentId(steps[stepIndex - 1].id);
  };

  const edit = () => {
    setCurrentId(FIRST_QUESTION_ID);
    setPhase("questions");
  };

  const submit = useCallback(async () => {
    setSaving(true);

    try {
      const result = await saveSymptomsAction(answers);

      if (!result.ok) {
        if (result.unauthorized) {
          router.replace(ROUTES.login);
          return;
        }

        const firstInvalid = Object.keys(result.errors ?? {}).find((id) =>
          isKnownQuestionId(id),
        );

        if (firstInvalid) {
          setPhase("questions");
          setCurrentId(firstInvalid);
        }

        toast.error(result.message);
        return;
      }

      clearDraft();
      setRecord(result.data);
      setPhase("done");
      router.refresh();
    } catch {
      toast.error(SYMPTOM_MESSAGES.saveFailed);
    } finally {
      setSaving(false);
    }
  }, [answers, router]);

  return {
    phase,
    isEditing,
    answers,
    steps,
    current,
    stepIndex,
    questionNumber,
    totalQuestions: TOTAL_QUESTIONS,
    positionPercent,
    canContinue,
    saving,
    record,
    answer,
    next,
    back,
    edit,
    submit,
  };
}
