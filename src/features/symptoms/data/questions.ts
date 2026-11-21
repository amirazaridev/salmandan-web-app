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

type Icon = ComponentProps<typeof HugeiconsIcon>["icon"];

export type AnswerValue = string | null;
export type Answers = Record<string, AnswerValue>;

export type OptionTone =
  | "green"
  | "blue"
  | "yellow"
  | "orange"
  | "red"
  | "purple";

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

const moodOptions: QuestionOption[] = [
  face("veryBad", "خیلی بد", "😞", "red"),
  face("bad", "بد", "🙁", "orange"),
  face("okay", "متوسط", "😐", "yellow"),
  face("good", "خوب", "🙂", "blue"),
  face("veryGood", "خیلی خوب", "😄", "green"),
];

const severityOptions = (noneLabel: string): QuestionOption[] => [
  face("veryHigh", "خیلی زیاد", "😞", "red"),
  face("high", "زیاد", "🙁", "orange"),
  face("medium", "متوسط", "😐", "yellow"),
  face("low", "کم", "🙂", "blue"),
  face("none", noneLabel, "😄", "green"),
];

const yesNoOptions: QuestionOption[] = [
  { value: "yes", label: "بله" },
  { value: "no", label: "خیر" },
];

const sleepOptions: QuestionOption[] = [
  { value: "under4", label: "کمتر از ۴ ساعت", icon: BedIcon },
  { value: "4to6", label: "۴ تا ۶ ساعت", icon: BedIcon },
  { value: "6to8", label: "۶ تا ۸ ساعت", icon: BedIcon },
  { value: "over8", label: "بیشتر از ۸ ساعت", icon: BedIcon },
];

const emotionalOptions: QuestionOption[] = [
  face("calm", "آرام", "😌", "blue"),
  face("worried", "نگران", "😟", "orange"),
  face("sad", "غمگین", "😔", "purple"),
  face("lonely", "تنها", "🥺", "yellow"),
  face("good", "خوب", "😊", "green"),
];

const appetiteOptions: QuestionOption[] = [
  { value: "low", label: "کم", icon: PlateIcon },
  { value: "medium", label: "متوسط", icon: Dish01Icon },
  { value: "good", label: "خوب", icon: Restaurant01Icon },
];

const fluidOptions: QuestionOption[] = Array.from({ length: 9 }, (_, index) => ({
  value: String(index),
  label: index === 8 ? "۸+" : String(index),
}));

const bowelOptions: QuestionOption[] = [
  { value: "normal", label: "طبیعی", icon: CheckmarkCircle01Icon },
  { value: "constipation", label: "یبوست", icon: InformationCircleIcon },
  { value: "diarrhea", label: "اسهال", icon: DropletIcon },
  { value: "urinary", label: "مشکل ادراری", icon: InformationCircleIcon },
];

const vomitingCountOptions: QuestionOption[] = [
  { value: "1", label: "۱ بار" },
  { value: "2", label: "۲ بار" },
  { value: "3+", label: "۳ بار یا بیشتر" },
];

export const baseQuestions: Question[] = [
  {
    id: "mood",
    section: "حال عمومی",
    title: "امروز حالت کلیات چطوره؟",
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
    hint: "تعداد لیوانها را تقریبی مشخص کنید",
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

export const followUpIdsByBase: Record<string, string> = {
  nausea: "nauseaSeverity",
  vomiting: "vomitingCount",
  breathlessness: "breathlessnessSeverity",
  newSymptom: "newSymptomDetail",
};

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

export function getOptionLabel(
  question: Question,
  value: AnswerValue,
): string {
  if (value == null || value === "") {
    return question.kind === "text" ? "بدون توضیح" : "—";
  }

  if (question.kind === "text") return value;

  return (
    question.options?.find((option) => option.value === value)?.label ?? value
  );
}

export function isSafetyAnswer(id: string, value: AnswerValue): boolean {
  if (["bleeding", "fall", "selfHarm"].includes(id)) return value === "yes";
  if (id === "vomitingCount") return value === "2" || value === "3+";
  if (id === "breathlessnessSeverity") {
    return value === "high" || value === "veryHigh";
  }
  return false;
}

export function hasSafetyFlag(answers: Answers): boolean {
  return Object.entries(answers).some(([id, value]) =>
    isSafetyAnswer(id, value),
  );
}
