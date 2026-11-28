import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

import { isValidIranianNationalCode } from "../src/features/auth/schemas/national-code";
import { PrismaClient } from "../src/generated/prisma/client";

const DEMO_NATIONAL_CODE = "1330011104";
const DEMO_PASSWORD = "password";
const SALT_ROUNDS = 12;

async function main() {
  if (!isValidIranianNationalCode(DEMO_NATIONAL_CODE)) {
    throw new Error("The demo national code is invalid.");
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to .env first.");
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  try {
    await prisma.user.upsert({
      where: { nationalCode: DEMO_NATIONAL_CODE },
      update: {},
      create: {
        fullName: "سالمند نمونه",
        nationalCode: DEMO_NATIONAL_CODE,
        password: await hash(DEMO_PASSWORD, SALT_ROUNDS),
        age: 68,
        gender: "female",
        cancerType: "breast",
        treatmentStage: "active",
        phone: "09120000000",
        address: "تهران",
      },
    });

    console.log(`Demo user ready: ${DEMO_NATIONAL_CODE} / ${DEMO_PASSWORD}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
