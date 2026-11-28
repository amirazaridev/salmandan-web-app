import "server-only";

import type { User } from "@/generated/prisma/client";
import { prisma } from "@/shared/lib/db";
import type { ApiUser } from "@/shared/types/api-user";
import {
  CANCER_TYPE_LABELS,
  GENDER_LABELS,
  TREATMENT_STAGE_LABELS,
} from "../constants/profile-options";

function genderLabel(code: string | null): string | null {
  return code ? (GENDER_LABELS[code] ?? null) : null;
}

function cancerTypeLabel(code: string | null): string | null {
  return code ? (CANCER_TYPE_LABELS[code] ?? null) : null;
}

function treatmentStageLabel(code: string | null): string | null {
  return code ? (TREATMENT_STAGE_LABELS[code] ?? null) : null;
}

export function toApiUser(user: User): ApiUser {
  return {
    id: user.id,
    nationalCode: user.nationalCode,
    name: user.fullName,
    age: user.age,
    gender: genderLabel(user.gender),
    cancerType: cancerTypeLabel(user.cancerType),
    stage: treatmentStageLabel(user.treatmentStage),
    phone: user.phone,
    address: user.address,
  };
}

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
