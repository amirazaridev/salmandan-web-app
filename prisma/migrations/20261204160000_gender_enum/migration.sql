-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('female', 'male');

-- AlterTable
-- The cast intentionally fails if any existing row has a gender value other
-- than 'female' or 'male', so invalid data must be fixed before migrating.
ALTER TABLE "users" ALTER COLUMN "gender" TYPE "Gender" USING "gender"::"Gender";
