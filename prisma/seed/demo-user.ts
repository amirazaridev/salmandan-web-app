import { hash } from "bcryptjs";

import type { PrismaClient } from "../../src/generated/prisma/client";
import { isValidIranianNationalCode } from "../../src/features/auth/schemas/national-code";
import { readDemoCredentials } from "../../src/shared/constants/demo";

const SALT_ROUNDS = 12;

export async function seedDemoUser(prisma: PrismaClient): Promise<number> {
  const { nationalCode, password } = readDemoCredentials();

  if (!isValidIranianNationalCode(nationalCode)) {
    throw new Error(`Invalid DEMO_NATIONAL_CODE: ${nationalCode}`);
  }

  const user = await prisma.user.upsert({
    where: { nationalCode },
    update: {},
    create: {
      fullName: "سالمند نمونه",
      nationalCode,
      password: await hash(password, SALT_ROUNDS),
      age: 68,
      gender: "female",
      cancerType: "breast",
      treatmentStage: "active",
      phone: "09120000000",
      address: "تهران",
    },
    select: { id: true },
  });

  return user.id;
}
