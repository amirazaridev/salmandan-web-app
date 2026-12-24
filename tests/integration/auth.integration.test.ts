import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { loginAction } from "@/features/auth/actions/login";
import { logoutAction } from "@/features/auth/actions/logout";
import { registerAction } from "@/features/auth/actions/register";
import { TOKEN_COOKIE } from "@/server/auth/auth-cookie";
import { verifySessionToken } from "@/server/auth/jwt";
import { verifyPassword } from "@/server/auth/password";
import { getCurrentUser } from "@/server/auth/session";
import { prisma } from "@/server/db/prisma";
import { AUTH_MESSAGES } from "@/shared/constants/messages";

import { makeNationalCode } from "./helpers";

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

const createdNationalCodes = new Set<string>();

function signupValues(nationalCode: string) {
  return {
    nationalCode,
    fullName: "کاربر آزمون",
    password: "TestPass123!",
    passwordConfirmation: "TestPass123!",
    age: "65",
    gender: "female" as const,
    cancerType: "breast",
    treatmentStage: "active",
  };
}

beforeEach(() => {
  mocks.cookieJar.clear();
});

afterEach(async () => {
  if (createdNationalCodes.size > 0) {
    await prisma.user.deleteMany({
      where: { nationalCode: { in: [...createdNationalCodes] } },
    });
    createdNationalCodes.clear();
  }
});

describe("auth actions integration", () => {
  it("registers a user, hashes the password, and starts a real session", async () => {
    const nationalCode = makeNationalCode();
    createdNationalCodes.add(nationalCode);

    const result = await registerAction(signupValues(nationalCode));

    expect(result).toEqual({
      ok: true,
      data: null,
      message: AUTH_MESSAGES.registerSuccess,
    });

    const user = await prisma.user.findUnique({
      where: { nationalCode },
      include: { sessions: true },
    });
    expect(user).not.toBeNull();
    if (!user) return;

    expect(user.password).not.toBe("TestPass123!");
    expect(await verifyPassword("TestPass123!", user.password)).toBe(true);
    expect(user.sessions).toHaveLength(1);

    const cookie = mocks.cookieJar.get(TOKEN_COOKIE);
    expect(cookie?.value).toBeTruthy();
    expect(cookie?.options).toMatchObject({
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });

    const payload = await verifySessionToken(cookie?.value ?? "");
    expect(payload).toEqual({
      userId: user.id,
      sessionId: user.sessions[0].id,
    });

    const currentUser = await getCurrentUser();
    expect(currentUser?.id).toBe(user.id);
  });

  it("rejects duplicate national codes without creating another user", async () => {
    const nationalCode = makeNationalCode();
    createdNationalCodes.add(nationalCode);

    expect((await registerAction(signupValues(nationalCode))).ok).toBe(true);
    mocks.cookieJar.clear();

    const duplicate = await registerAction(signupValues(nationalCode));

    expect(duplicate).toMatchObject({
      ok: false,
      message: AUTH_MESSAGES.duplicateNationalCode,
    });
    expect(await prisma.user.count({ where: { nationalCode } })).toBe(1);
  });

  it("validates credentials and creates a new session on login", async () => {
    const nationalCode = makeNationalCode();
    createdNationalCodes.add(nationalCode);
    await registerAction(signupValues(nationalCode));
    const user = await prisma.user.findUniqueOrThrow({
      where: { nationalCode },
    });
    mocks.cookieJar.clear();

    const wrong = await loginAction({
      nationalCode,
      password: "WrongPass123!",
    });
    expect(wrong).toMatchObject({
      ok: false,
      message: AUTH_MESSAGES.invalidCredentials,
    });
    expect(mocks.cookieJar.has(TOKEN_COOKIE)).toBe(false);

    const success = await loginAction({
      nationalCode,
      password: "TestPass123!",
    });
    expect(success).toMatchObject({
      ok: true,
      message: AUTH_MESSAGES.loginSuccess,
    });
    expect(await prisma.session.count({ where: { userId: user.id } })).toBe(2);

    const cookie = mocks.cookieJar.get(TOKEN_COOKIE);
    const payload = await verifySessionToken(cookie?.value ?? "");
    expect(payload?.userId).toBe(user.id);
  });

  it("revokes the session and clears the cookie on logout", async () => {
    const nationalCode = makeNationalCode();
    createdNationalCodes.add(nationalCode);
    await registerAction(signupValues(nationalCode));

    const token = mocks.cookieJar.get(TOKEN_COOKIE)?.value ?? "";
    const payload = await verifySessionToken(token);
    expect(payload).not.toBeNull();
    if (!payload) return;

    await logoutAction();

    expect(mocks.cookieJar.get(TOKEN_COOKIE)?.value).toBe("");
    expect(mocks.revalidatePath).toHaveBeenCalled();

    const session = await prisma.session.findUniqueOrThrow({
      where: { id: payload.sessionId },
    });
    expect(session.revokedAt).not.toBeNull();
    expect(await getCurrentUser()).toBeNull();
  });
});
