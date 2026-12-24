import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { saveSymptomsAction } from "@/features/symptoms/actions/save-symptoms";
import {
  findSymptomByDate,
  listSymptoms,
  upsertSymptom,
} from "@/features/symptoms/server/symptom.repository";
import { TOKEN_COOKIE } from "@/server/auth/auth-cookie";
import { signSessionToken } from "@/server/auth/jwt";
import { prisma } from "@/server/db/prisma";
import { createSession } from "@/server/repositories/session.repository";
import {
  AUTH_MESSAGES,
  SYMPTOM_MESSAGES,
} from "@/shared/constants/messages";
import { dayKeyInTehran } from "@/shared/lib/date";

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

const createdUserIds: number[] = [];

async function createAuthenticatedUser() {
  const user = await prisma.user.create({
    data: {
      fullName: "کاربر علائم",
      nationalCode: makeNationalCode(),
      password: "not-used-in-integration-test",
    },
  });
  createdUserIds.push(user.id);

  const session = await createSession(
    user.id,
    new Date(Date.now() + 60 * 60 * 1000),
  );
  const token = await signSessionToken(user.id, session.id);
  mocks.cookieJar.set(TOKEN_COOKIE, { value: token });

  return user;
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
});

describe("symptoms action integration", () => {
  it("saves validated answers with real scoring and safety flags", async () => {
    const user = await createAuthenticatedUser();

    const result = await saveSymptomsAction({
      mood: "good",
      pain: "high",
      nausea: "yes",
      nauseaSeverity: "medium",
      bleeding: "yes",
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data).toMatchObject({
      date: dayKeyInTehran(),
      answers: {
        mood: "good",
        pain: "high",
        nausea: "yes",
        nauseaSeverity: "medium",
        bleeding: "yes",
      },
      pain: 7.5,
      fatigue: 0,
      nausea: 5,
      safetyFlag: true,
    });

    const second = await saveSymptomsAction({ mood: "bad" });
    expect(second.ok).toBe(true);
    expect(await prisma.symptomRecord.count({ where: { userId: user.id } })).toBe(
      1,
    );

    const saved = await findSymptomByDate(user.id, dayKeyInTehran());
    expect(saved).toMatchObject({
      answers: { mood: "bad" },
      pain: 0,
      fatigue: 0,
      nausea: 0,
      safetyFlag: false,
    });
  });

  it("rejects invalid answers without writing to the database", async () => {
    const user = await createAuthenticatedUser();

    const result = await saveSymptomsAction({ pain: "extreme" });

    expect(result).toMatchObject({
      ok: false,
      message: SYMPTOM_MESSAGES.invalidAnswers,
      errors: { pain: SYMPTOM_MESSAGES.invalidAnswer },
    });
    expect(await prisma.symptomRecord.count({ where: { userId: user.id } })).toBe(
      0,
    );
  });

  it("requires an active session", async () => {
    const result = await saveSymptomsAction({ mood: "good" });

    expect(result).toMatchObject({
      ok: false,
      unauthorized: true,
      message: AUTH_MESSAGES.sessionExpired,
    });
  });

  it("keeps symptom history isolated per user", async () => {
    const userA = await createAuthenticatedUser();
    const userB = await createAuthenticatedUser();

    await upsertSymptom(
      userA.id,
      "2026-12-10",
      { mood: "good" },
      { pain: 1, fatigue: 2, nausea: 3 },
      false,
    );
    await upsertSymptom(
      userB.id,
      "2026-12-10",
      { mood: "bad" },
      { pain: 4, fatigue: 5, nausea: 6 },
      true,
    );

    const listA = await listSymptoms(userA.id);
    expect(listA).toHaveLength(1);
    expect(listA[0]).toMatchObject({
      answers: { mood: "good" },
      pain: 1,
      fatigue: 2,
      nausea: 3,
      safetyFlag: false,
    });

    const recordB = await findSymptomByDate(userB.id, "2026-12-10");
    expect(recordB).toMatchObject({
      answers: { mood: "bad" },
      pain: 4,
      fatigue: 5,
      nausea: 6,
      safetyFlag: true,
    });
  });
});
