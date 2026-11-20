export type SymptomPoint = {
  label: string;
  pain: number;
  fatigue: number;
  nausea: number;
};

export type Medication = {
  name: string;
  time: string;
  period: "صبح" | "شب" | "ظهر";
  icon: "pain" | "vitamin";
};

export const dashboardUser = {
  name: "علی محمدی",
  greeting: "علی محمدی عزیز",
  fallback: "ع",
  notifications: 1,
};

export const todaySymptoms = {
  progress: 80,
  title: "ثبت علائم امروز",
  subtitle: "وضعیت تکمیل اطلاعات امروز",
};

export const symptomChartConfig = {
  pain: { label: "درد", color: "var(--color-chart-1)" },
  fatigue: { label: "خستگی", color: "var(--color-chart-2)" },
  nausea: { label: "تهوع", color: "var(--color-chart-3)" },
} as const;

export const weeklySymptomData: SymptomPoint[] = [
  { label: "شنبه", pain: 6, fatigue: 4, nausea: 2 },
  { label: "یکشنبه", pain: 7, fatigue: 4.5, nausea: 2.5 },
  { label: "دوشنبه", pain: 6.5, fatigue: 4, nausea: 2 },
  { label: "سه‌شنبه", pain: 7.5, fatigue: 5, nausea: 3 },
  { label: "چهارشنبه", pain: 6.8, fatigue: 4.6, nausea: 2.6 },
  { label: "پنجشنبه", pain: 6, fatigue: 4, nausea: 2 },
  { label: "جمعه", pain: 7.2, fatigue: 4.4, nausea: 2.4 },
];

export const monthlySymptomData: SymptomPoint[] = [
  { label: "هفته اول", pain: 6.2, fatigue: 4.1, nausea: 2.2 },
  { label: "هفته دوم", pain: 6.9, fatigue: 4.7, nausea: 2.8 },
  { label: "هفته سوم", pain: 6.4, fatigue: 4.3, nausea: 2.3 },
  { label: "هفته چهارم", pain: 7.1, fatigue: 4.5, nausea: 2.6 },
];

export const medications: Medication[] = [
  { name: "داروی ضد درد", time: "۱۰:۰۰", period: "صبح", icon: "pain" },
  { name: "داروی ویتامین D", time: "۲۰:۰۰", period: "شب", icon: "vitamin" },
];

export const suggestedArticle = {
  title: "مقاله آموزشی پیشنهادی",
  subtitle: "راهکارهای کاهش خستگی در بیماران سرطانی",
  cta: "مطالعه مقاله",
  image: "/images/hero2.png",
  ribbon: "/images/logo.png",
  alt: "مطالعه مقاله آموزشی درباره کاهش خستگی",
};
