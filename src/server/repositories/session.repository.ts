import "server-only";

import { prisma } from "@/server/db/prisma";

export type ActiveSession = {
  id: string;
  userId: number;
};

export function createSession(userId: number, expiresAt: Date) {
  const now = new Date();

  return prisma.$transaction(async (tx) => {
    await tx.session.deleteMany({
      where: {
        userId,
        OR: [{ expiresAt: { lte: now } }, { revokedAt: { not: null } }],
      },
    });

    return tx.session.create({
      data: { userId, expiresAt },
      select: { id: true, userId: true, expiresAt: true },
    });
  });
}

export function findActiveSession(
  sessionId: string,
): Promise<ActiveSession | null> {
  return prisma.session.findFirst({
    where: {
      id: sessionId,
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
    select: { id: true, userId: true },
  });
}

export async function revokeSession(sessionId: string): Promise<void> {
  await prisma.session.updateMany({
    where: { id: sessionId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
