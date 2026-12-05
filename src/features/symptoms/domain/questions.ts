import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  BedIcon,
  CheckmarkCircle01Icon,
  Dish01Icon,
  DropletIcon,
  InformationCircleIcon,
  PlateIcon,
  Restaurant01Icon,
} from "@hugeicons/core-free-icons";

import {
  APPETITE_VALUES,
  BOWEL_VALUES,
  EMOTIONAL_VALUES,
  FLUID_VALUES,
  FOLLOW_UP_BY_BASE,
  MOOD_VALUES,
  SEVERITY_VALUES,
  SLEEP_VALUES,
  VOMITING_COUNT_VALUES,
  YES_NO_VALUES,
  type AnswerValue,
  type Answers,
} from "@/features/symptoms/domain/catalog";

export type { AnswerValue, Answers };

type Icon = ComponentProps<typeof HugeiconsIcon>["icon"];

export type OptionTone =
  "green" | "blue" | "yellow" | "orange" | "red" | "purple";

export type QuestionOption = {
  value: string;
  label: string;
  emoji?: string;
  tone?: OptionTone;
  icon?: Icon;
};

export type QuestionKind = "faces" | "yesno" | "single" | "count" | "text";

export type Question = {
  id: string;
  section?: string;
  title: string;
  kind: QuestionKind;
  hint?: string;
  options?: QuestionOption[];
  optional?: boolean;
};

const face = (
  value: string,
  label: string,
  emoji: string,
  tone: OptionTone,
): QuestionOption => ({ value, label, emoji, tone });

type FaceMeta = { label: string; emoji: string; tone: OptionTone };

const moodMeta: Record<(typeof MOOD_VALUES)[number], FaceMeta> = {
  veryBad: { label: "خیلی بد", emoji: "😞", tone: "red" },
  bad: { label: "بد", emoji: "🙁", tone: "orange" },
  okay: { label: "متوسط", emoji: "😐", tone: "yellow" },
  good: { label: "خوب", emoji: "🙂", tone: "blue" },
  veryGood: { label: "خیلی خوب", emoji: "😄", tone: "green" },
};

const moodOptions: QuestionOption[] = MOOD_VALUES.map((value) =>
  face(
    value,
    moodMeta[value].label,
    moodMeta[value].emoji,
    moodMeta[value].tone,
  ),
);

const severityMeta: Record<(typeof SEVERITY_VALUES)[number], FaceMeta> = {
  veryHigh: { label: "خیلی زیاد", emoji: "😞", tone: "red" },
  high: { label: "زیاد", emoji: "🙁", tone: "orange" },
  medium: { label: "متوسط", emoji: "😐", tone: "yellow" },
  low: { label: "کم", emoji: "🙂", tone: "blue" },
  none: { label: "اصلاً", emoji: "😄", tone: "green" },
};

const severityOptions = (noneLabel: string): QuestionOption[] =>
  SEVERITY_VALUES.map((value) => {
    const meta = severityMeta[value];
    return face(
      value,
      value === "none" ? noneLabel : meta.label,
      meta.emoji,
      meta.tone,
    );
  });

const yesNoLabels: Record<(typeof YES_NO_VALUES)[number], string> = {
  yes: "بله",
  no: "خیر",
};

const yesNoOptions: QuestionOption[] = YES_NO_VALUES.map((value) => ({
  value,
  label: yesNoLabels[value],
}));

const sleepLabels: Record<(typeof SLEEP_VALUES)[number], string> = {
  under4: "کمتر از ۴ ساعت",
  "4to6": "۴ تا ۶ ساعت",
  "6to8": "۶ تا ۸ ساعت",
  over8: "بیشتر از ۸ ساعت",
};

const sleepOptions: QuestionOption[] = SLEEP_VALUES.map((value) => ({
  value,
  label: sleepLabels[value],
  icon: BedIcon,
}));

const emotionalMeta: Record<(typeof EMOTIONAL_VALUES)[number], FaceMeta> = {
  calm: { label: "آرام", emoji: "😌", tone: "blue" },
  worried: { label: "نگران", emoji: "😟", tone: "orange" },
  sad: { label: "غمگین", emoji: "😔", tone: "purple" },
  lonely: { label: "تنها", emoji: "🥺", tone: "yellow" },
  good: { label: "خوب", emoji: "😊", tone: "green" },
};

const emotionalOptions: QuestionOption[] = EMOTIONAL_VALUES.map((value) => {
  const meta = emotionalMeta[value];
  return face(value, meta.label, meta.emoji, meta.tone);
});

const appetiteLabels: Record<(typeof APPETITE_VALUES)[number], string> = {
  low: "کم",
  medium: "متوسط",
  good: "خوب",
};

const appetiteIcons: Record<(typeof APPETITE_VALUES)[number], Icon> = {
  low: PlateIcon,
  medium: Dish01Icon,
  good: Restaurant01Icon,
};

const appetiteOptions: QuestionOption[] = APPETITE_VALUES.map((value) => ({
  value,
  label: appetiteLabels[value],
  icon: appetiteIcons[value],
}));

const fluidOptions: QuestionOption[] = FLUID_VALUES.map((value) => ({
  value,
  label: value === "8" ? "۸+" : value,
}));

const bowelLabels: Record<(typeof BOWEL_VALUES)[number], string> = {
  normal: "طبیعی",
  constipation: "یبوست",
  diarrhea: "اسهال",
  urinary: "مشکل ادراری",
};

const bowelIcons: Record<(typeof BOWEL_VALUES)[number], Icon> = {
  normal: CheckmarkCircle01Icon,
  constipation: InformationCircleIcon,
  diarrhea: DropletIcon,
  urinary: InformationCircleIcon,
};

const bowelOptions: QuestionOption[] = BOWEL_VALUES.map((value) => ({
  value,
  label: bowelLabels[value],
  icon: bowelIcons[value],
}));

const vomitingCountLabels: Record<
  (typeof VOMITING_COUNT_VALUES)[number],
  string
> = {
  "1": "۱ بار",
  "2": "۲ بار",
  "3+": "۳ بار یا بیشتر",
};

const vomitingCountOptions: QuestionOption[] = VOMITING_COUNT_VALUES.map(
  (value) => ({ value, label: vomitingCountLabels[value] }),
);

export const baseQuestions: Question[] = [
  {
    id: "mood",
    section: "حال عمومی",
    title: "امروز حالت کلی چطوره؟",
    kind: "faces",
    options: moodOptions,
  },
  {
    id: "pain",
    section: "علائم جسمی",
    title: "امروز چقدر درد داری؟",
    kind: "faces",
    options: severityOptions("اصلاً ندارم"),
  },
  {
    id: "fatigue",
    section: "علائم جسمی",
    title: "امروز چقدر خستگی داری؟",
    kind: "faces",
    options: severityOptions("اصلاً خسته نیستم"),
  },
  {
    id: "sleep",
    section: "خواب",
    title: "دیشب چند ساعت خوابیدی؟",
    kind: "single",
    options: sleepOptions,
  },
  {
    id: "emotional",
    section: "روانی",
    title: "امروز بیشتر چه احساسی داشتی؟",
    kind: "single",
    options: emotionalOptions,
  },
  {
    id: "nausea",
    section: "علائم جسمی",
    title: "امروز تهوع داشتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "vomiting",
    section: "علائم جسمی",
    title: "امروز استفراغ داشتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "appetite",
    section: "علائم جسمی",
    title: "اشتهایت امروز چطور بود؟",
    kind: "single",
    options: appetiteOptions,
  },
  {
    id: "fluids",
    section: "علائم جسمی",
    title: "امروز چقدر مایعات خوردی؟",
    kind: "count",
    hint: "تعداد لیوان‌ها را تقریبی مشخص کنید",
    options: fluidOptions,
  },
  {
    id: "bowel",
    section: "علائم جسمی",
    title: "دفع امروز طبیعی بود؟",
    kind: "single",
    options: bowelOptions,
  },
  {
    id: "fever",
    section: "علائم جسمی",
    title: "تب یا احساس گرمای غیرعادی داشتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "breathlessness",
    section: "علائم جسمی",
    title: "تنگی نفس داشتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "bleeding",
    section: "علائم جسمی",
    title: "خونریزی غیرعادی دیدی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "fall",
    section: "ایمنی",
    title: "امروز زمین خوردی یا نزدیک بود بیفتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "selfHarm",
    section: "ایمنی",
    title: "امروز افکاری درباره آسیب رساندن به خودت داشتی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
  {
    id: "newSymptom",
    section: "ایمنی",
    title: "علامت جدید یا غیرمعمولی دیدی؟",
    kind: "yesno",
    options: yesNoOptions,
  },
];

export const followUpIdsByBase: Record<string, string> = FOLLOW_UP_BY_BASE;

const followUps: Record<string, (answer: AnswerValue) => Question | null> = {
  nausea: (answer) =>
    answer === "yes"
      ? {
          id: "nauseaSeverity",
          section: "علائم جسمی",
          title: "شدت تهوع چقدر بود؟",
          kind: "faces",
          options: severityOptions("اصلاً"),
        }
      : null,
  vomiting: (answer) =>
    answer === "yes"
      ? {
          id: "vomitingCount",
          section: "علائم جسمی",
          title: "چند بار استفراغ داشتی؟",
          kind: "single",
          options: vomitingCountOptions,
        }
      : null,
  breathlessness: (answer) =>
    answer === "yes"
      ? {
          id: "breathlessnessSeverity",
          section: "علائم جسمی",
          title: "تنگی نفس چقدر شدید بود؟",
          kind: "faces",
          options: severityOptions("اصلاً"),
        }
      : null,
  newSymptom: (answer) =>
    answer === "yes"
      ? {
          id: "newSymptomDetail",
          section: "ایمنی",
          title: "لطفاً علامت جدید را کوتاه توضیح دهید",
          kind: "text",
          hint: "نوشتن توضیح اختیاری است",
          optional: true,
        }
      : null,
};

export function buildSteps(answers: Answers): Question[] {
  const steps: Question[] = [];

  for (const question of baseQuestions) {
    steps.push(question);
    const followUp = followUps[question.id]?.(answers[question.id] ?? null);
    if (followUp) steps.push(followUp);
  }

  return steps;
}

export function getOptionLabel(question: Question, value: AnswerValue): string {
  if (value == null || value === "") {
    return question.kind === "text" ? "بدون توضیح" : "—";
  }

  if (question.kind === "text") return value;

  return (
    question.options?.find((option) => option.value === value)?.label ?? value
  );
}
