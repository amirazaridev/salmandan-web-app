import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { EducationBrowser } from "@/features/education/components/education-browser";
import { StudyTip } from "@/features/education/components/study-tip";
import {
  toEducationArticle,
  type EducationPayload,
} from "@/features/education/lib/api";
import { ApiError, apiFetch, getToken } from "@/server/http/api-server";

export const metadata: Metadata = {
  title: "آموزش‌ها",
  description: "مقالات آموزشی خودمراقبتی برای بیماران سالمند",
};

export default async function EducationPage() {
  if (!(await getToken())) {
    redirect("/login");
  }

  let payload: EducationPayload;
  try {
    payload = (await apiFetch<EducationPayload>("/articles")).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    throw error;
  }

  return (
    <main className="flex flex-col gap-4 px-4 pt-6 pb-4 sm:gap-5 md:px-6 md:pt-7 lg:px-8 lg:pt-8">
      <EducationBrowser
        articles={payload.articles.map(toEducationArticle)}
        categories={payload.categories}
        summary={payload.readingSummary}
      />
      <StudyTip />
    </main>
  );
}
