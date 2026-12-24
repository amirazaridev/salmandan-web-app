export type AnswerValue = string | null;
export type Answers = Record<string, AnswerValue>;

export const MAX_ANSWER_LENGTH = 500;

export const SEVERITY_VALUES = [
  "veryHigh",
  "high",
  "medium",
  "low",
  "none",
] as const;

export const MOOD_VALUES = [
  "veryBad",
  "bad",
  "okay",
  "good",
  "veryGood",
] as const;

export const YES_NO_VALUES = ["yes", "no"] as const;

export const SLEEP_VALUES = ["under4", "4to6", "6to8", "over8"] as const;

export const EMOTIONAL_VALUES = [
  "calm",
  "worried",
  "sad",
  "lonely",
  "good",
] as const;

export const APPETITE_VALUES = ["low", "medium", "good"] as const;

export const FLUID_VALUES = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
] as const;

export const BOWEL_VALUES = [
  "normal",
  "constipation",
  "diarrhea",
  "urinary",
] as const;

export const VOMITING_COUNT_VALUES = ["1", "2", "3+"] as const;

export const BASE_QUESTION_IDS = [
  "mood",
  "pain",
  "fatigue",
  "sleep",
  "emotional",
  "nausea",
  "vomiting",
  "appetite",
  "fluids",
  "bowel",
  "fever",
  "breathlessness",
  "bleeding",
  "fall",
  "selfHarm",
  "newSymptom",
] as const;

export const FOLLOW_UP_IDS = [
  "nauseaSeverity",
  "vomitingCount",
  "breathlessnessSeverity",
  "newSymptomDetail",
] as const;

export type BaseQuestionId = (typeof BASE_QUESTION_IDS)[number];
export type FollowUpQuestionId = (typeof FOLLOW_UP_IDS)[number];
export type QuestionId = BaseQuestionId | FollowUpQuestionId;

export const QUESTION_IDS: readonly QuestionId[] = [
  ...BASE_QUESTION_IDS,
  ...FOLLOW_UP_IDS,
];

export const FIRST_QUESTION_ID: QuestionId = BASE_QUESTION_IDS[0];

export type QuestionKind = "faces" | "yesno" | "single" | "count" | "text";

export type OptionTone =
  "green" | "blue" | "yellow" | "orange" | "red" | "purple";

export type QuestionIcon =
  | "bed"
  | "plate"
  | "dish"
  | "restaurant"
  | "check"
  | "info"
  | "droplet"
  | "water";

export type QuestionOption = {
  value: string;
  label: string;
  emoji?: string;
  tone?: OptionTone;
  icon?: QuestionIcon;
};

export type Question = {
  id: QuestionId;
  section?: string;
  title: string;
  kind: QuestionKind;
  hint?: string;
  options?: QuestionOption[];
  optional?: boolean;
};

type FaceMeta = { label: string; emoji: string; tone: OptionTone };

function face(
  value: string,
  label: string,
  emoji: string,
  tone: OptionTone,
): QuestionOption {
  return { value, label, emoji, tone };
}

function fromMeta<Value extends string>(
  values: readonly Value[],
  meta: Record<Value, FaceMeta>,
): QuestionOption[] {
  return values.map((value) =>
    face(value, meta[value].label, meta[value].emoji, meta[value].tone),
  );
}

const MOOD_META: Record<(typeof MOOD_VALUES)[number], FaceMeta> = {
  veryBad: { label: "خیلی بد", emoji: "😞", tone: "red" },
  bad: { label: "بد", emoji: "🙁", tone: "orange" },
  okay: { label: "متوسط", emoji: "😐", tone: "yellow" },
  good: { label: "خوب", emoji: "🙂", tone: "blue" },
  veryGood: { label: "خیلی خوب", emoji: "😄", tone: "green" },
};

const SEVERITY_META: Record<(typeof SEVERITY_VALUES)[number], FaceMeta> = {
  veryHigh: { label: "خیلی زیاد", emoji: "😞", tone: "red" },
  high: { label: "زیاد", emoji: "🙁", tone: "orange" },
  medium: { label: "متوسط", emoji: "😐", tone: "yellow" },
  low: { label: "کم", emoji: "🙂", tone: "blue" },
  none: { label: "اصلاً", emoji: "😄", tone: "green" },
};

const EMOTIONAL_META: Record<(typeof EMOTIONAL_VALUES)[number], FaceMeta> = {
  calm: { label: "آرام", emoji: "😌", tone: "blue" },
  worried: { label: "نگران", emoji: "😟", tone: "orange" },
  sad: { label: "غمگین", emoji: "😔", tone: "purple" },
  lonely: { label: "تنها", emoji: "🥺", tone: "yellow" },
  good: { label: "خوب", emoji: "😊", tone: "green" },
};

const YES_NO_LABELS: Record<(typeof YES_NO_VALUES)[number], string> = {
  yes: "بله",
  no: "خیر",
};

const SLEEP_LABELS: Record<(typeof SLEEP_VALUES)[number], string> = {
  under4: "کمتر از ۴ ساعت",
  "4to6": "۴ تا ۶ ساعت",
  "6to8": "۶ تا ۸ ساعت",
  over8: "بیشتر از ۸ ساعت",
};

const APPETITE_LABELS: Record<(typeof APPETITE_VALUES)[number], string> = {
  low: "کم",
  medium: "متوسط",
  good: "خوب",
};

const APPETITE_ICONS: Record<(typeof APPETITE_VALUES)[number], QuestionIcon> = {
  low: "plate",
  medium: "dish",
  good: "restaurant",
};

const BOWEL_LABELS: Record<(typeof BOWEL_VALUES)[number], string> = {
  normal: "طبیعی",
  constipation: "یبوست",
  diarrhea: "اسهال",
  urinary: "مشکل ادراری",
};

const BOWEL_ICONS: Record<(typeof BOWEL_VALUES)[number], QuestionIcon> = {
  normal: "check",
  constipation: "info",
  diarrhea: "droplet",
  urinary: "info",
};

const VOMITING_COUNT_LABELS: Record<
  (typeof VOMITING_COUNT_VALUES)[number],
  string
> = {
  "1": "۱ بار",
  "2": "۲ بار",
  "3+": "۳ بار یا بیشتر",
};

function severityOptions(noneLabel: string): QuestionOption[] {
  return SEVERITY_VALUES.map((value) => {
    const meta = SEVERITY_META[value];

    return face(
      value,
      value === "none" ? noneLabel : meta.label,
      meta.emoji,
      meta.tone,
    );
  });
}

const MOOD_OPTIONS = fromMeta(MOOD_VALUES, MOOD_META);
const EMOTIONAL_OPTIONS = fromMeta(EMOTIONAL_VALUES, EMOTIONAL_META);

const YES_NO_OPTIONS: QuestionOption[] = YES_NO_VALUES.map((value) => ({
  value,
  label: YES_NO_LABELS[value],
}));

const SLEEP_OPTIONS: QuestionOption[] = SLEEP_VALUES.map((value) => ({
  value,
  label: SLEEP_LABELS[value],
  icon: "bed",
}));

const APPETITE_OPTIONS: QuestionOption[] = APPETITE_VALUES.map((value) => ({
  value,
  label: APPETITE_LABELS[value],
  icon: APPETITE_ICONS[value],
}));

const FLUID_OPTIONS: QuestionOption[] = FLUID_VALUES.map((value) => ({
  value,
  label: value === "8" ? "۸+" : value,
}));

const BOWEL_OPTIONS: QuestionOption[] = BOWEL_VALUES.map((value) => ({
  value,
  label: BOWEL_LABELS[value],
  icon: BOWEL_ICONS[value],
}));

const VOMITING_COUNT_OPTIONS: QuestionOption[] = VOMITING_COUNT_VALUES.map(
  (value) => ({ value, label: VOMITING_COUNT_LABELS[value] }),
);

export const QUESTION_DEFINITIONS: Record<QuestionId, Question> = {
  mood: {
    id: "mood",
    section: "حال عمومی",
    title: "امروز حالت کلی چطوره؟",
    kind: "faces",
    options: MOOD_OPTIONS,
  },
  pain: {
    id: "pain",
    section: "علائم جسمی",
    title: "امروز چقدر درد داری؟",
    kind: "faces",
    options: severityOptions("اصلاً ندارم"),
  },
  fatigue: {
    id: "fatigue",
    section: "علائم جسمی",
    title: "امروز چقدر خستگی داری؟",
    kind: "faces",
    options: severityOptions("اصلاً خسته نیستم"),
  },
  sleep: {
    id: "sleep",
    section: "خواب",
    title: "دیشب چند ساعت خوابیدی؟",
    kind: "single",
    options: SLEEP_OPTIONS,
  },
  emotional: {
    id: "emotional",
    section: "روانی",
    title: "امروز بیشتر چه احساسی داشتی؟",
    kind: "single",
    options: EMOTIONAL_OPTIONS,
  },
  nausea: {
    id: "nausea",
    section: "علائم جسمی",
    title: "امروز تهوع داشتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  vomiting: {
    id: "vomiting",
    section: "علائم جسمی",
    title: "امروز استفراغ داشتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  appetite: {
    id: "appetite",
    section: "علائم جسمی",
    title: "اشتهایت امروز چطور بود؟",
    kind: "single",
    options: APPETITE_OPTIONS,
  },
  fluids: {
    id: "fluids",
    section: "علائم جسمی",
    title: "امروز چقدر مایعات خوردی؟",
    kind: "count",
    hint: "تعداد لیوان‌ها را تقریبی مشخص کنید",
    options: FLUID_OPTIONS,
  },
  bowel: {
    id: "bowel",
    section: "علائم جسمی",
    title: "دفع امروز طبیعی بود؟",
    kind: "single",
    options: BOWEL_OPTIONS,
  },
  fever: {
    id: "fever",
    section: "علائم جسمی",
    title: "تب یا احساس گرمای غیرعادی داشتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  breathlessness: {
    id: "breathlessness",
    section: "علائم جسمی",
    title: "تنگی نفس داشتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  bleeding: {
    id: "bleeding",
    section: "علائم جسمی",
    title: "خونریزی غیرعادی دیدی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  fall: {
    id: "fall",
    section: "ایمنی",
    title: "امروز زمین خوردی یا نزدیک بود بیفتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  selfHarm: {
    id: "selfHarm",
    section: "ایمنی",
    title: "امروز افکاری درباره آسیب رساندن به خودت داشتی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  newSymptom: {
    id: "newSymptom",
    section: "ایمنی",
    title: "علامت جدید یا غیرمعمولی دیدی؟",
    kind: "yesno",
    options: YES_NO_OPTIONS,
  },
  nauseaSeverity: {
    id: "nauseaSeverity",
    section: "علائم جسمی",
    title: "شدت تهوع چقدر بود؟",
    kind: "faces",
    options: severityOptions("اصلاً"),
  },
  vomitingCount: {
    id: "vomitingCount",
    section: "علائم جسمی",
    title: "چند بار استفراغ داشتی؟",
    kind: "single",
    options: VOMITING_COUNT_OPTIONS,
  },
  breathlessnessSeverity: {
    id: "breathlessnessSeverity",
    section: "علائم جسمی",
    title: "تنگی نفس چقدر شدید بود؟",
    kind: "faces",
    options: severityOptions("اصلاً"),
  },
  newSymptomDetail: {
    id: "newSymptomDetail",
    section: "ایمنی",
    title: "لطفاً علامت جدید را کوتاه توضیح دهید",
    kind: "text",
    hint: "نوشتن توضیح اختیاری است",
    optional: true,
  },
};

export const BASE_QUESTIONS: Question[] = BASE_QUESTION_IDS.map(
  (id) => QUESTION_DEFINITIONS[id],
);

export const FOLLOW_UP_BY_BASE: Partial<
  Record<BaseQuestionId, FollowUpQuestionId>
> = {
  nausea: "nauseaSeverity",
  vomiting: "vomitingCount",
  breathlessness: "breathlessnessSeverity",
  newSymptom: "newSymptomDetail",
};

export const BASE_BY_FOLLOW_UP: Partial<
  Record<FollowUpQuestionId, BaseQuestionId>
> = {
  nauseaSeverity: "nausea",
  vomitingCount: "vomiting",
  breathlessnessSeverity: "breathlessness",
  newSymptomDetail: "newSymptom",
};

function buildQuestionValues(): Map<QuestionId, readonly string[] | null> {
  const values = new Map<QuestionId, readonly string[] | null>();

  for (const id of QUESTION_IDS) {
    const definition = QUESTION_DEFINITIONS[id];
    values.set(
      id,
      definition.kind === "text"
        ? null
        : (definition.options ?? []).map((option) => option.value),
    );
  }

  return values;
}

const QUESTION_VALUES = buildQuestionValues();

export function isKnownQuestionId(id: string): id is QuestionId {
  return QUESTION_VALUES.has(id as QuestionId);
}

export function isAllowedAnswer(id: string, value: string): boolean {
  if (!isKnownQuestionId(id)) return false;

  const values = QUESTION_VALUES.get(id);

  if (values === undefined) return false;

  if (values === null) {
    return value.trim().length > 0 && value.length <= MAX_ANSWER_LENGTH;
  }

  return values.includes(value);
}

export function baseIdOf(id: QuestionId): BaseQuestionId {
  if ((BASE_QUESTION_IDS as readonly string[]).includes(id)) {
    return id as BaseQuestionId;
  }

  return BASE_BY_FOLLOW_UP[id as FollowUpQuestionId] ?? BASE_QUESTION_IDS[0];
}

export function expectedQuestionIds(answers: Answers): QuestionId[] {
  const expected: QuestionId[] = [...BASE_QUESTION_IDS];

  for (const base of BASE_QUESTION_IDS) {
    const followUpId = FOLLOW_UP_BY_BASE[base];

    if (!followUpId) continue;
    if (answers[base] !== "yes") continue;
    if (QUESTION_DEFINITIONS[followUpId].optional) continue;

    expected.push(followUpId);
  }

  return expected;
}

export function pruneFollowUpAnswers(answers: Answers): Answers {
  const next = { ...answers };

  for (const base of BASE_QUESTION_IDS) {
    const followUpId = FOLLOW_UP_BY_BASE[base];

    if (followUpId && next[base] !== "yes") {
      delete next[followUpId];
    }
  }

  return next;
}

export function buildSteps(answers: Answers): Question[] {
  const steps: Question[] = [];

  for (const base of BASE_QUESTION_IDS) {
    steps.push(QUESTION_DEFINITIONS[base]);

    const followUpId = FOLLOW_UP_BY_BASE[base];
    if (!followUpId) continue;
    if (answers[base] !== "yes") continue;

    steps.push(QUESTION_DEFINITIONS[followUpId]);
  }

  return steps;
}

export function getOptionLabel(question: Question, value: AnswerValue): string {
  if (value == null || value === "") {
    return question.kind === "text" ? "بدون توضیح" : "—";
  }

  if (question.kind === "text") return value;

  return (
    question.options?.find((option) => option.value === value)?.label ?? "—"
  );
}
