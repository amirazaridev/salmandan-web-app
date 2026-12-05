import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/server/db/prisma";

export function findUserByNationalCode(nationalCode: string) {
  return prisma.user.findUnique({ where: { nationalCode } });
}

export function findUserById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function isNationalCodeTaken(
  nationalCode: string,
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { nationalCode },
    select: { id: true },
  });
  return user !== null;
}

export function createUser(input: Prisma.UserUncheckedCreateInput) {
  return prisma.user.create({ data: input });
}

export function updateUserProfile(
  id: number,
  data: Prisma.UserUncheckedUpdateInput,
) {
  return prisma.user.update({ where: { id }, data });
}
