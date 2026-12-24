import type { ReactNode } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SymptomsFlow } from "@/features/symptoms/components/symptoms-flow";
import { saveDraft } from "@/features/symptoms/domain/draft";
import {
  BASE_QUESTION_IDS,
  QUESTION_DEFINITIONS,
} from "@/features/symptoms/domain/questions";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { SYMPTOM_MESSAGES } from "@/shared/constants/messages";
import { dayKeyInTehran } from "@/shared/lib/date";

const mocks = vi.hoisted(() => ({
  replace: vi.fn(),
  refresh: vi.fn(),
  saveSymptomsAction: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace, refresh: mocks.refresh }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("@/features/symptoms/actions/save-symptoms", () => ({
  saveSymptomsAction: mocks.saveSymptomsAction,
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

function allBaseAnswers(): Record<string, string> {
  return Object.fromEntries(
    BASE_QUESTION_IDS.map((id) => [
      id,
      QUESTION_DEFINITIONS[id].options?.[0]?.value ?? "no",
    ]),
  );
}

beforeEach(() => {
  mocks.saveSymptomsAction.mockReset();
  mocks.replace.mockReset();
  mocks.refresh.mockReset();
});

describe("SymptomsFlow", () => {
  it("renders the loading skeleton on the server", () => {
    const html = renderToString(<SymptomsFlow />);

    expect(html).toContain("در حال بارگذاری حال امروز…");
    expect(html).not.toContain("امروز حالت کلی چطوره؟");
  });

  it("renders the first question and advances after answering", () => {
    render(<SymptomsFlow />);

    expect(
      screen.getByRole("heading", { name: "امروز حالت کلی چطوره؟" }),
    ).toBeInTheDocument();

    const nextButton = screen.getByRole("button", { name: /مرحله بعد/ });
    expect(nextButton).toBeDisabled();

    fireEvent.click(screen.getByText("خوب"));
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);
    expect(
      screen.getByRole("heading", { name: "امروز چقدر درد داری؟" }),
    ).toBeInTheDocument();
  });

  it("resumes from a saved draft question", () => {
    saveDraft({
      date: dayKeyInTehran(),
      answers: { mood: "good", pain: "low" },
      currentId: "pain",
      phase: "questions",
      savedAt: Date.now(),
    });

    render(<SymptomsFlow />);

    expect(
      screen.getByRole("heading", { name: "امروز چقدر درد داری؟" }),
    ).toBeInTheDocument();
  });

  it("submits the summary and shows the success screen", async () => {
    const answers = allBaseAnswers();
    const record: SymptomRecordDTO = {
      id: 1,
      date: dayKeyInTehran(),
      answers,
      pain: 0,
      fatigue: 0,
      nausea: 0,
      safetyFlag: false,
    };
    mocks.saveSymptomsAction.mockResolvedValue({
      ok: true,
      data: record,
      message: SYMPTOM_MESSAGES.saved,
    });
    saveDraft({
      date: dayKeyInTehran(),
      answers,
      currentId: "mood",
      phase: "summary",
      savedAt: Date.now(),
    });

    render(<SymptomsFlow />);

    expect(screen.getByText("خلاصه وضعیت امروز")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /ثبت نهایی/ }));

    expect(
      await screen.findByText("پاسخ‌های امروز با موفقیت ثبت شد"),
    ).toBeInTheDocument();
    expect(mocks.saveSymptomsAction).toHaveBeenCalledWith(answers);
    expect(
      window.localStorage.getItem("salmandan_symptom_draft_v1"),
    ).toBeNull();
  });
});
