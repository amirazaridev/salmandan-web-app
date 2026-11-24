import type { ApiArticle } from "@/features/education/lib/api";
import { dayKeyInTehran } from "@/shared/lib/date";

export type SymptomPoint = {
  label: string;
  pain: number;
  fatigue: number;
  nausea: number;
  hasRecord?: boolean;
};

export type SymptomsSummary = {
  weekly: SymptomPoint[];
  monthly: SymptomPoint[];
  today: {
    recorded: boolean;
    progress: number;
    safetyFlag: boolean;
  };
};

export type SuggestedArticle = {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  progress: number;
  coverImage?: string;
};

type DatedRecord = { date: string | null };

function shiftDate(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

export function withRecordFlags(
  summary: SymptomsSummary,
  records: DatedRecord[],
): SymptomsSummary {
  const dates = new Set(
    records
      .map((record) => record.date)
      .filter((date): date is string => Boolean(date)),
  );
  const today = dayKeyInTehran();

  return {
    ...summary,
    weekly: summary.weekly.map((point, index) => ({
      ...point,
      hasRecord: dates.has(shiftDate(today, index - 6)),
    })),
    monthly: summary.monthly.map((point, index) => {
      const start = shiftDate(today, -(27 - 7 * index));
      const end = shiftDate(today, -(21 - 7 * index));

      return {
        ...point,
        hasRecord: [...dates].some((date) => date >= start && date <= end),
      };
    }),
  };
}

export function pickSuggestedArticle(
  articles: ApiArticle[],
): SuggestedArticle | null {
  if (articles.length === 0) return null;

  const article = articles.find((item) => item.progress < 100) ?? articles[0];

  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    readMinutes: article.readMinutes,
    progress: article.progress,
    coverImage: article.coverImage ?? undefined,
  };
}
