import "dotenv/config";

import { afterAll } from "vitest";

process.env.JWT_SECRET ??=
  "integration-test-secret-that-is-long-enough-for-hs256-signing";
process.env.JWT_EXPIRES_IN_SECONDS ??= "3600";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL is required for integration tests. Start PostgreSQL (see docker-compose.yml) and set DATABASE_URL.",
  );
}

const { prisma } = await import("../../src/server/db/prisma");

afterAll(async () => {
  await prisma.$disconnect();
});
