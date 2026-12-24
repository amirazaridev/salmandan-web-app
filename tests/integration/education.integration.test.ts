import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { updateProgressAction } from "@/features/education/actions/update-progress";
import {
  findPublishedArticle,
  listPublishedArticles,
  updateArticleProgress,
} from "@/features/education/server/article.repository";
import { TOKEN_COOKIE } from "@/server/auth/auth-cookie";
import { signSessionToken } from "@/server/auth/jwt";
import { prisma } from "@/server/db/prisma";
import { createSession } from "@/server/repositories/session.repository";
import { EDUCATION_MESSAGES } from "@/shared/constants/messages";

import { makeNationalCode, uniqueSlug } from "./helpers";

const mocks = vi.hoisted(() => ({
  cookieJar: new Map<
    string,
    { value: string; options?: Record<string, unknown> }
  >(),
  revalidatePath: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: (name: string) => {
      const entry = mocks.cookieJar.get(name);
      return entry ? { name, value: entry.value } : undefined;
    },
    set: (name: string, value: string, options?: Record<string, unknown>) => {
      mocks.cookieJar.set(name, { value, options });
    },
  })),
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

const createdUserIds: number[] = [];
const createdArticleSlugs: string[] = [];
const createdCategorySlugs: string[] = [];

async function createUser() {
  const user = await prisma.user.create({
    data: {
      fullName: "کاربر آموزش",
      nationalCode: makeNationalCode(),
      password: "not-used-in-integration-test",
    },
  });
  createdUserIds.push(user.id);
  return user;
}

async function createArticleFixture(isPublished = true) {
  const categorySlug = uniqueSlug("acat");
  const articleSlug = uniqueSlug("art");
  createdCategorySlugs.push(categorySlug);
  createdArticleSlugs.push(articleSlug);

  const category = await prisma.articleCategory.create({
    data: {
      slug: categorySlug,
      label: "آموزش",
      icon: "book",
      tone: "blue",
    },
  });

  const article = await prisma.article.create({
    data: {
      slug: articleSlug,
      title: "مقاله آزمون",
      excerpt: "خلاصه مقاله",
      categoryId: category.id,
      readMinutes: 4,
      content: ["پاراگراف اول"],
      keyPoints: ["نکته اول"],
      isPublished,
      sortOrder: 1,
    },
  });

  return { category, article };
}

async function authenticate(userId: number) {
  const session = await createSession(
    userId,
    new Date(Date.now() + 60 * 60 * 1000),
  );
  const token = await signSessionToken(userId, session.id);
  mocks.cookieJar.set(TOKEN_COOKIE, { value: token });
}

beforeEach(() => {
  mocks.cookieJar.clear();
});

afterEach(async () => {
  if (createdUserIds.length > 0) {
    await prisma.user.deleteMany({
      where: { id: { in: createdUserIds.splice(0) } },
    });
  }

  if (createdArticleSlugs.length > 0) {
    await prisma.article.deleteMany({
      where: { slug: { in: createdArticleSlugs.splice(0) } },
    });
  }

  if (createdCategorySlugs.length > 0) {
    await prisma.articleCategory.deleteMany({
      where: { slug: { in: createdCategorySlugs.splice(0) } },
    });
  }
});

describe("education repository integration", () => {
  it("tracks article progress and isolates it per user", async () => {
    const userA = await createUser();
    const userB = await createUser();
    const { article } = await createArticleFixture();

    const initial = await findPublishedArticle(userA.id, article.slug);
    expect(initial).toMatchObject({
      slug: article.slug,
      progress: 0,
      content: ["پاراگراف اول"],
      keyPoints: ["نکته اول"],
    });

    const updated = await updateArticleProgress(userA.id, article.slug, 40);
    expect(updated?.progress).toBe(40);

    const completed = await updateArticleProgress(userA.id, article.slug, 100);
    expect(completed?.progress).toBe(100);

    const progressRow = await prisma.articleProgress.findUnique({
      where: {
        userId_articleId: { userId: userA.id, articleId: article.id },
      },
    });
    expect(progressRow?.completedAt).not.toBeNull();

    const otherUserArticle = await findPublishedArticle(
      userB.id,
      article.slug,
    );
    expect(otherUserArticle?.progress).toBe(0);

    const summaries = await listPublishedArticles(userA.id);
    expect(
      summaries.find((summary) => summary.slug === article.slug)?.progress,
    ).toBe(100);
  });

  it("hides unpublished articles from reads and progress updates", async () => {
    const user = await createUser();
    const { article } = await createArticleFixture(false);

    expect(await findPublishedArticle(user.id, article.slug)).toBeNull();
    expect(await updateArticleProgress(user.id, article.slug, 50)).toBeNull();
  });
});

describe("education action integration", () => {
  it("updates progress through the server action with a real session", async () => {
    const user = await createUser();
    const { article } = await createArticleFixture();
    await authenticate(user.id);

    const result = await updateProgressAction(article.slug, 55);

    expect(result).toMatchObject({
      ok: true,
      message: EDUCATION_MESSAGES.progressSaved,
    });

    const saved = await findPublishedArticle(user.id, article.slug);
    expect(saved?.progress).toBe(55);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(3);

    const invalid = await updateProgressAction(article.slug, 101);
    expect(invalid).toEqual({
      ok: false,
      message: EDUCATION_MESSAGES.invalidProgress,
    });

    const missing = await updateProgressAction("missing-article-slug", 10);
    expect(missing).toEqual({
      ok: false,
      message: EDUCATION_MESSAGES.notFound,
    });
  });

  it("rejects progress updates without a session", async () => {
    const result = await updateProgressAction("some-article", 10);

    expect(result).toMatchObject({ ok: false, unauthorized: true });
  });
});
