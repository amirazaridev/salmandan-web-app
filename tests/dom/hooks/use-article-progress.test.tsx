import { act, renderHook } from "@testing-library/react";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  calculateReadProgress,
  useArticleProgress,
} from "@/features/education/components/article-details/use-article-progress";
import { EDUCATION_MESSAGES } from "@/shared/constants/messages";

const mocks = vi.hoisted(() => ({
  replace: vi.fn(),
  refresh: vi.fn(),
  updateProgressAction: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace, refresh: mocks.refresh }),
}));

vi.mock("@/features/education/actions/update-progress", () => ({
  updateProgressAction: mocks.updateProgressAction,
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const baseProps = { slug: "healthy-nutrition", initialProgress: 20 };

function setup(initialProgress = baseProps.initialProgress) {
  return renderHook(
    (props: { slug: string; initialProgress: number }) =>
      useArticleProgress(props),
    { initialProps: { slug: baseProps.slug, initialProgress } },
  );
}

beforeEach(() => {
  mocks.updateProgressAction.mockReset();
  mocks.replace.mockReset();
  mocks.refresh.mockReset();
});

describe("calculateReadProgress", () => {
  it("keeps the current progress when the content height is unknown", () => {
    expect(
      calculateReadProgress({
        contentHeight: 0,
        contentTopOffset: 0,
        viewportHeight: 800,
        currentProgress: 35,
      }),
    ).toBe(35);
  });

  it("estimates the read percentage from the visible content", () => {
    expect(
      calculateReadProgress({
        contentHeight: 1000,
        contentTopOffset: 0,
        viewportHeight: 800,
        currentProgress: 0,
      }),
    ).toBe(80);
    expect(
      calculateReadProgress({
        contentHeight: 1000,
        contentTopOffset: 400,
        viewportHeight: 800,
        currentProgress: 0,
      }),
    ).toBe(40);
  });

  it("never moves progress backwards or past the auto-save cap", () => {
    expect(
      calculateReadProgress({
        contentHeight: 1000,
        contentTopOffset: 400,
        viewportHeight: 800,
        currentProgress: 60,
      }),
    ).toBe(60);
    expect(
      calculateReadProgress({
        contentHeight: 1000,
        contentTopOffset: 0,
        viewportHeight: 5000,
        currentProgress: 0,
      }),
    ).toBe(99);
  });

  it("returns zero when the content has not entered the viewport yet", () => {
    expect(
      calculateReadProgress({
        contentHeight: 1000,
        contentTopOffset: 1000,
        viewportHeight: 800,
        currentProgress: 0,
      }),
    ).toBe(0);
  });
});

describe("useArticleProgress", () => {
  it("marks the article as completed and refreshes the route", async () => {
    mocks.updateProgressAction.mockResolvedValue({
      ok: true,
      data: null,
      message: "saved",
    });
    const { result } = setup();

    await act(async () => {
      await result.current.markAsCompleted();
    });

    expect(mocks.updateProgressAction).toHaveBeenCalledWith(
      "healthy-nutrition",
      100,
    );
    expect(result.current.progress).toBe(100);
    expect(result.current.completed).toBe(true);
    expect(toast.success).toHaveBeenCalled();
    expect(mocks.refresh).toHaveBeenCalled();
  });

  it("shows the server error and keeps progress when saving fails", async () => {
    mocks.updateProgressAction.mockResolvedValue({
      ok: false,
      message: "ذخیره نشد",
    });
    const { result } = setup();

    await act(async () => {
      await result.current.markAsCompleted();
    });

    expect(result.current.progress).toBe(20);
    expect(result.current.completed).toBe(false);
    expect(toast.error).toHaveBeenCalledWith("ذخیره نشد");
    expect(mocks.refresh).not.toHaveBeenCalled();
  });

  it("redirects to login when the session has expired", async () => {
    mocks.updateProgressAction.mockResolvedValue({
      ok: false,
      unauthorized: true,
      message: "expired",
    });
    const { result } = setup();

    await act(async () => {
      await result.current.markAsCompleted();
    });

    expect(mocks.replace).toHaveBeenCalledWith("/login");
    expect(toast.error).not.toHaveBeenCalled();
    expect(result.current.completed).toBe(false);
  });

  it("handles a rejected action call", async () => {
    mocks.updateProgressAction.mockRejectedValue(new Error("network"));
    const { result } = setup();

    await act(async () => {
      await result.current.markAsCompleted();
    });

    expect(toast.error).toHaveBeenCalledWith(EDUCATION_MESSAGES.saveFailed);
    expect(result.current.progress).toBe(20);
  });

  it("adopts a higher progress reported by the server after refresh", () => {
    const { result, rerender } = setup(20);

    rerender({ slug: "healthy-nutrition", initialProgress: 60 });
    expect(result.current.progress).toBe(60);

    rerender({ slug: "healthy-nutrition", initialProgress: 60 });
    expect(result.current.progress).toBe(60);
  });

  it("treats a fully read article as completed from the start", () => {
    const { result } = setup(100);

    expect(result.current.progress).toBe(100);
    expect(result.current.completed).toBe(true);
  });
});
