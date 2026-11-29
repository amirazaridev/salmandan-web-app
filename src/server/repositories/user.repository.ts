import "server-only";

import { prisma } from "@/server/db";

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

export type CreateUserInput = {
  fullName: string;
  nationalCode: string;
  password: string;
  age: number | null;
  gender: string | null;
  cancerType: string | null;
  treatmentStage: string | null;
  phone: string | null;
  address: string | null;
};

export function createUser(input: CreateUserInput) {
  return prisma.user.create({ data: input });
}

export type UpdateUserProfileInput = {
  fullName: string;
  age: number | null;
  gender: string | null;
  cancerType: string | null;
  treatmentStage: string | null;
  phone: string | null;
  address: string | null;
};

export function updateUserProfile(id: number, data: UpdateUserProfileInput) {
  return prisma.user.update({ where: { id }, data });
}
