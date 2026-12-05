export type ReadingSummary = {
  percent: number;
  readCount: number;
  totalCount: number;
  totalTime: string;
};

type ProgressItem = {
  progress: number;
  readMinutes: number;
};

/** Reading progress across every published article. */
export function readingSummary(articles: ProgressItem[]): ReadingSummary {
  const totalCount = articles.length;

  if (totalCount === 0) {
    return { percent: 0, readCount: 0, totalCount: 0, totalTime: "0 دقیقه" };
  }

  const percent = Math.round(
    articles.reduce((total, article) => total + article.progress, 0) /
      totalCount,
  );

  const readArticles = articles.filter((article) => article.progress > 0);
  const minutes = readArticles.reduce(
    (total, article) => total + article.readMinutes,
    0,
  );

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  const totalTime =
    hours === 0
      ? `${rest} دقیقه`
      : `${hours} ساعت${rest > 0 ? ` و ${rest} دقیقه` : ""}`;

  return {
    percent,
    readCount: readArticles.length,
    totalCount,
    totalTime,
  };
}
