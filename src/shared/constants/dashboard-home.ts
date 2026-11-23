/** Grid classes shared by the dashboard home page and its loading skeleton. */
export const DASHBOARD_HOME_GRID_CLASS =
  "flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8 xl:grid xl:grid-cols-12 xl:gap-5";

export const dashboardHomeColumnClass = {
  todaySymptoms: "xl:col-span-3",
  symptomsTrend: "xl:col-span-9",
  medications: "xl:col-span-6",
  article: "xl:col-span-6",
} as const;
